import "dotenv/config";
import Stripe from "stripe";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);



export const createCheckoutSession = async (req, res) => {
  let order;

  try {
    const { cartItems, shippingAddress, shippingType, discount = 0 } = req.body;

    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ msg: "Login required" });
    }

    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({ msg: "Cart is empty" });
    }

    if (!shippingAddress || shippingAddress.trim().length < 10) {
      return res.status(400).json({ msg: "Invalid shipping address" });
    }

    const clientUrl = process.env.CLIENT_URL;

    if (!clientUrl) {
      return res.status(500).json({ msg: "CLIENT_URL is missing" });
    }

    // Məhsul məlumatlarını sifariş üçün hazırlayırıq
    const savedItems = [];
    const line_items = [];

    for (const item of cartItems) {
      const productId = item.productId || item.product?._id || item._id;

      const product = await Product.findById(productId);

      if (!product) {
        throw new Error(`Product not found: ${productId}`);
      }

      const selectedOptions = item.selectedOptions || {};
      const optionDescription = Object.entries(selectedOptions)
        .map(([key, value]) => `${key}: ${value}`)
        .join(", ");

      const prices =
        Array.isArray(item.prices) && item.prices.length
          ? item.prices.map(Number)
          : [Number(item.finalPrice ?? item.basePrice ?? product.price)];

      const quantity = prices.length;

      const basePrice = Number(item.basePrice ?? product.price);

      const unitPrice = prices.reduce((sum, price) => sum + price, 0) / quantity;

      savedItems.push({
        product: product._id,
        productName: item.name || product.name,
        productImage: item.image || product.image || "",
        basePrice,
        price: unitPrice,
        quantity,
        prices,
        selectedOptions,
        isConfigured: Boolean(item.isConfigured),
      });

      // Hər vahidin öz qiymətini Stripe-a göndəririk
      prices.forEach((price) => {
        line_items.push({
          price_data: {
            currency: "usd",
            product_data: {
              name: item.name || product.name,
              description: optionDescription || "Standart məhsul",
            },
            unit_amount: Math.round(price * 100),
          },
          quantity: 1,
        });
      });
    }

    if (shippingType === "Express") {
      line_items.push({
        price_data: {
          currency: "usd",
          product_data: {
            name: "Express Shipping",
          },
          unit_amount: 2000,
        },
        quantity: 1,
      });
    }

    const subtotal = savedItems.reduce(
      (sum, item) =>
        sum + item.prices.reduce((a, b) => a + b, 0),
      0
    );

    const shippingCost = shippingType === "Express" ? 20 : 0;
    const validDiscount = Math.min(
      Math.max(Number(discount) || 0, 0),
      subtotal + shippingCost
    );

    // Sifarişi əvvəlcə pending olaraq yaradırıq
    order = await Order.create({
      user: userId,
      items: savedItems,
      shippingAddress,
      totalAmount: subtotal + shippingCost - validDiscount,
      status: "pending",
    });

    const sessionData = {
      payment_method_types: ["card"],
      mode: "payment",
      line_items,

      success_url: `${clientUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${clientUrl}/cancel`,

      client_reference_id: String(userId),

      metadata: {
        orderId: String(order._id),
      },
    };

    // Promo kod endirimi
    if (validDiscount > 0) {
      const coupon = await stripe.coupons.create({
        amount_off: Math.round(validDiscount * 100),
        currency: "usd",
        duration: "once",
      });

      sessionData.discounts = [{ coupon: coupon.id }];
    }

    const session = await stripe.checkout.sessions.create(sessionData);

    order.stripeSessionId = session.id;
    await order.save();

    res.json({
      id: session.id,
      orderId: order._id,
    });

  } catch (err) {
    console.error("STRIPE CHECKOUT ERROR:", err);

    // Stripe session yarana bilmədikdə boş pending sifariş saxlamırıq
    if (order) {
      await Order.findByIdAndDelete(order._id);
    }

    res.status(500).json({
      msg: err.message || "Payment failed",
    });
  }
};

// Stripe ödənişini təsdiqləyən webhook
export const stripeWebhook = async (req, res) => {
  const signature = req.headers["stripe-signature"];

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("Webhook signature error:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;

      if (session.payment_status === "paid") {
        await Order.findOneAndUpdate(
          {
            _id: session.metadata.orderId,
            stripeSessionId: session.id,
          },
          {
            status: "paid",
          }
        );
      }
    }

    res.json({ received: true });

  } catch (err) {
    console.error("Webhook processing error:", err);
    res.status(500).json({ msg: "Webhook processing failed" });
  }
};
