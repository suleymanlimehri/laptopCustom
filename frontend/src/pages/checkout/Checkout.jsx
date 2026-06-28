import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../../axiosInstance";
import { useLanguage } from "../../context/languageContext";
import { useTheme } from "../../context/ThemeContext";
import "./Checkout.css";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

export default function Checkout() {
  const navigate = useNavigate();
  const { language, languageData } = useLanguage();
  const t = languageData[language].checkoutPage;
  const { theme } = useTheme();

  const [cartItems, setCartItems] = useState([]);

  const [shippingAddress, setShippingAddress] = useState("");
  const [shippingType, setShippingType] = useState("Standard");

  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [promoMessage, setPromoMessage] = useState("");

  const [processing, setProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
  }, []);

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => {
      return sum + (item.prices?.reduce((a, b) => a + b, 0) || 0);
    }, 0);
  };

  const getShippingCost = () => {
    return shippingType === "Express" ? 20 : 0;
  };

  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    const shippingCost = getShippingCost();
    return Math.max(subtotal + shippingCost - discount, 0);
  };

  const handleApplyPromo = () => {
    if (promoCode.trim().toLowerCase() === "mehri10") {
      setDiscount(10);
      setPromoMessage(t.promoApplied);
    } else {
      setDiscount(0);
      setPromoMessage(t.promoInvalid);
    }
  };

  const handleCompletePayment = async () => {
    if (shippingAddress.trim().length < 10) {
      setErrorMessage(t.invalidAddress);
      return;
    }

    try {
      setProcessing(true);
      setErrorMessage("");

      const stripe = await stripePromise;

      const { data } = await axios.post("/api/stripe/create-checkout-session", {
        cartItems,
        shippingAddress,
        shippingType,
        discount,
      });

      const result = await stripe.redirectToCheckout({
        sessionId: data.id,
      });

      if (result.error) {
        setErrorMessage(result.error.message);
      }
    } catch (err) {
      console.error("Stripe Error:", err);

      if (err.response) {
        console.log(err.response.data);
        setErrorMessage(
          err.response.data.msg || err.response.data.error || "Payment failed.",
        );
      } else {
        setErrorMessage(err.message);
      }
    }
  };

  return (
    <div className={`checkout-page ${theme}`}>
      <div className="checkout-container">
        {/* LEFT */}
        <div className="checkout-left">
          <h1>{t.checkout}</h1>

          {cartItems.length === 0 ? (
            <p className="empty">{t.emptyCartMessage}</p>
          ) : (
            cartItems.map((item, idx) => (
              <div key={idx} className="item-card">
                <img src={item.image || "/placeholder.jpg"} alt="" />

                <div>
                  <h3>{item.name}</h3>
                  <p>
                    {t.basePrice}: ${item.basePrice}
                  </p>

                  <p>
                    {t.quantity}: {item.prices?.length || 1}
                  </p>

                  <p>
                    {t.totalForItem}: $
                    {item.prices?.reduce((a, b) => a + b, 0) || 0}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* RIGHT */}
        <div className="checkout-right">
          <h2>
            {t.total}: ${calculateTotal()}
          </h2>

          <textarea
            placeholder={t.shippingAddress}
            value={shippingAddress}
            onChange={(e) => setShippingAddress(e.target.value)}
          />

          <div className="row">
            <div className="box">
              <label>{t.shipping}</label>
              <select
                value={shippingType}
                onChange={(e) => setShippingType(e.target.value)}
              >
                <option value="Standard">{t.standard}</option>
                <option value="Express">{t.express}</option>
              </select>
            </div>
          </div>

          <div className="promo">
            <input
              placeholder={t.promoCode}
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
            />
            <button onClick={handleApplyPromo}>{t.apply}</button>
          </div>

          {promoMessage && <p className="info">{promoMessage}</p>}
          {errorMessage && <p className="error">{errorMessage}</p>}

          <button
            className="pay-btn"
            onClick={handleCompletePayment}
            disabled={processing || shippingAddress.trim().length < 10}
          >
            {processing ? t.processing : t.completePayment}
          </button>
        </div>
      </div>
    </div>
  );
}
