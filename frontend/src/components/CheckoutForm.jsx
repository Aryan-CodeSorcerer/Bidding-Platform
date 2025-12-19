// src/components/CheckoutForm.jsx
import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { motion } from "framer-motion";
import { ShoppingCart, CheckCircle2, AlertTriangle } from "lucide-react";
import axios from "axios";



function toCents(amount) {
  const n = typeof amount === "string" ? Number(amount) : amount;
  if (Number.isNaN(n) || !isFinite(n)) return null;
  return Math.round(n * 100);
}

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: "16px",
      color: "#0f172a",
      "::placeholder": { color: "#94a3b8" },
      fontFamily:
        "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto",
    },
    invalid: { color: "#ef4444" },
  },
};


export default function CheckoutForm({ product: propProduct }) {
  const stripe = useStripe();
  const elements = useElements();


  const fallbackProduct = {
    name: "Stubborn Attachments",
    price: 20.0,
    image: "https://i.imgur.com/EHyR2nP.png",
  };
  const product = propProduct ?? fallbackProduct;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState({
    line1: "",
    city: "",
    state: "",
    postal_code: "",
    country: "US",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  
  const formatPrice = (p) =>
    typeof p === "number" ? p.toFixed(2) : Number(p).toFixed(2);

  
  if (!product) {
    return (
      <div className="max-w-xl mx-auto p-6">
        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 rounded-lg">
          <AlertTriangle className="inline-block mr-2" size={16} />
          <strong>No product selected</strong>
          <p className="text-sm mt-1">Choose a product before paying.</p>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!stripe || !elements) {
      setError("Stripe is not loaded yet. Try again in a moment.");
      return;
    }

    const cents = toCents(product.price);
    if (cents === null) {
      setError("Invalid product price. Check product data.");
      return;
    }

    setLoading(true);
    try {
      const resp = await axios.post(
        "http://localhost:5000/create-payment-intent",
        {
          amount: cents,
          currency: "usd",
          name,
          email,
          shipping: {
            name,
            address: {
              line1: address.line1,
              city: address.city,
              state: address.state,
              postal_code: address.postal_code,
              country: address.country,
            },
          },
        },
        { headers: { "Content-Type": "application/json" } }
      );

      const clientSecret = resp?.data?.clientSecret;
      if (!clientSecret) throw new Error("No client secret returned from server");

      const cardElement = elements.getElement(CardElement);
      if (!cardElement) throw new Error("Card element not found");

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name,
            email,
            address: {
              line1: address.line1,
              city: address.city,
              state: address.state,
              postal_code: address.postal_code,
              country: address.country,
            },
          },
        },
      });

      if (result.error) {
        setError(result.error.message || "Payment failed");
        setLoading(false);
        return;
      }

      if (result.paymentIntent && result.paymentIntent.status === "succeeded") {
        
        window.location.href = "/success";
      } else {
        setError("Payment processing — please check your bank or try again.");
        setLoading(false);
      }
    } catch (err) {
      console.error("Payment error:", err);
      setError(err?.response?.data?.error || err.message || "Payment failed");
      setLoading(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-[60vh] flex items-start justify-center p-6"
    >
      <div className="max-w-4xl w-full grid gap-6 md:grid-cols-2">
        {/* product preview */}
        <motion.div
          initial={{ scale: 0.995 }}
          whileHover={{ scale: 1.01 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="p-6 rounded-2xl bg-white/60 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-lg"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-56 object-cover rounded-xl shadow-sm"
          />

          <div className="mt-4 flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {product.name}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Instant delivery • 30-day returns
              </p>
            </div>

            <div className="text-2xl font-bold text-slate-900 dark:text-white">
              ${formatPrice(product.price)}
            </div>
          </div>

          <ul className="mt-4 text-sm text-slate-600 dark:text-slate-400 space-y-2">
            <li>• Secure payment (Stripe)</li>
            <li>• Customer support 24/7</li>
            <li>• Lorem ipsum dolor sit amet.</li>
          </ul>
        </motion.div>

        {/* checkout form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="p-6 rounded-2xl bg-white/60 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
              Payment details
            </h4>
            <div className="text-sm text-slate-600 dark:text-slate-400">
              ${formatPrice(product.price)}
            </div>
          </div>

          <div className="mt-4 grid gap-3">
            <label className="block text-sm">
              <div className="mb-1 text-slate-700 dark:text-slate-200">Name</div>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full p-2 rounded-md border bg-white/80 dark:bg-slate-900/40"
              />
            </label>

            <label className="block text-sm">
              <div className="mb-1 text-slate-700 dark:text-slate-200">Email</div>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full p-2 rounded-md border bg-white/80 dark:bg-slate-900/40"
              />
            </label>

            <div>
              <div className="mb-2 text-sm text-slate-700 dark:text-slate-200">Shipping address</div>
              <input
                required
                value={address.line1}
                onChange={(e) => setAddress({ ...address, line1: e.target.value })}
                placeholder="Street address"
                className="w-full p-2 rounded-md border bg-white/80 dark:bg-slate-900/40"
              />
              <div className="flex gap-2 mt-2">
                <input
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  placeholder="City"
                  className="flex-1 p-2 rounded-md border bg-white/80 dark:bg-slate-900/40"
                />
                <input
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  placeholder="State"
                  className="w-28 p-2 rounded-md border bg-white/80 dark:bg-slate-900/40"
                />
                <input
                  value={address.postal_code}
                  onChange={(e) => setAddress({ ...address, postal_code: e.target.value })}
                  placeholder="ZIP"
                  className="w-28 p-2 rounded-md border bg-white/80 dark:bg-slate-900/40"
                />
              </div>
            </div>

            <div>
              <div className="mb-2 text-sm text-slate-700 dark:text-slate-200">Card details</div>
              <div className="p-3 border rounded-md bg-white">
                <CardElement options={CARD_ELEMENT_OPTIONS} />
              </div>
            </div>
          </div>

          {error && (
            <div className="mt-4 p-3 rounded-md bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-700 flex items-start gap-2">
              <AlertTriangle size={16} />
              <div className="text-sm">{error}</div>
            </div>
          )}

          <div className="mt-6">
            <motion.button
              whileTap={{ scale: 0.985 }}
              type="submit"
              disabled={loading}
              className={`w-full flex items-center justify-center gap-3 py-3 rounded-xl text-white font-semibold transition-all
                ${loading ? "bg-slate-500 cursor-not-allowed" : "bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600"}`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-25"></circle>
                    <path d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" className="opacity-75" fill="currentColor"></path>
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  <ShoppingCart size={16} />
                  Pay ${formatPrice(product.price)}
                </>
              )}
            </motion.button>

            <div className="mt-3 text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2">
              <CheckCircle2 size={14} className="text-emerald-500" />
              Secure payment • We never store your card details
            </div>
          </div>
        </motion.form>
      </div>
    </motion.section>
  );
}
