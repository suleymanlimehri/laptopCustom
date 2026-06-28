import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = async (req, res) => {
    try {
        const { cartItems, shippingAddress, shippingType } = req.body;

        const line_items = cartItems.map((item) => ({
            price_data: {
                currency: "usd",
                product_data: {
                    name: item.name,
                },
                unit_amount: Math.round(item.basePrice * 100),
            },
            quantity: item.prices?.length || 1,
        }));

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
        console.log("CLIENT_URL:", process.env.CLIENT_URL);
        console.log("Success URL:", `${process.env.CLIENT_URL}/success`);
        console.log("Cancel URL:", `${process.env.CLIENT_URL}/cancel`);
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],

            mode: "payment",

            line_items,
            success_url: `${process.env.CLIENT_URL}/success`,
            cancel_url: `${process.env.CLIENT_URL}/cancel`,

            metadata: {
                shippingAddress,
            },
        });

        res.json({
            id: session.id,
        });
    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
};