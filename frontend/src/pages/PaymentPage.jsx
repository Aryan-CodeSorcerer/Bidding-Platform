import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { ShoppingCart, Check, X } from "lucide-react";

const Message = ({ message }) => (
  <section className="max-w-xl mx-auto mt-20 p-6 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl shadow-lg text-center border border-slate-200 dark:border-slate-700">
    <p className="text-lg text-slate-800 dark:text-slate-200">{message}</p>
  </section>
);

export default function PaymentPage() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const product = {
    name: "Stubborn Attachments",
    image: "https://i.imgur.com/EHyR2nP.png",
    price: 20,
  };

  const handleCheckout = async () => {
    setError(null);
    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/create-checkout-session",
        { product },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response?.data?.url) {
        window.location.href = response.data.url;
      } else {
        throw new Error("Checkout session creation failed");
      }
    } catch (err) {
      setError(err?.response?.data?.error || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    if (query.get("success")) {
      setMessage("Order placed successfully! Check your email for confirmation.");
    }
    if (query.get("canceled")) {
      setMessage("Order canceled. Continue shopping anytime.");
    }
  }, []);

  if (message) return <Message message={message} />;

  return (
    <section className="min-h-screen flex items-center justify-center p-6 bg-gray-100 dark:bg-slate-800 transition-colors duration-300">
      <div className="max-w-4xl w-full grid gap-8 md:grid-cols-2">

        {/* Product Display */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="p-6 rounded-3xl shadow-xl bg-white/60 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-slate-800"
        >
          <motion.img
            src={product.image}
            alt={product.name}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 250 }}
            className="w-full rounded-2xl shadow-md"
          />

          <h3 className="mt-5 text-xl font-semibold text-slate-800 dark:text-slate-100">
            {product.name}
          </h3>
          <p className="text-3xl font-bold mt-2 text-slate-900 dark:text-white">
            ${product.price}.00
          </p>

          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
            High-quality book. Instant access. Secure checkout via Stripe.
          </p>
        </motion.div>

        {/* Checkout Panel */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="p-6 rounded-3xl shadow-xl bg-white/60 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-slate-800"
        >
          <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
            Review & Pay
          </h4>

          <div className="mt-4 p-4 rounded-2xl bg-white/70 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center gap-4">
            <img
              src={product.image}
              className="w-16 h-16 rounded-xl object-cover"
            />

            <div>
              <div className="font-medium text-slate-800 dark:text-slate-100">
                {product.name}
              </div>
              <div className="text-slate-600 dark:text-slate-400 text-sm">
                ${product.price}.00
              </div>
            </div>
          </div>

          {error && (
            <div className="mt-4 p-3 bg-red-500/10 text-red-600 dark:text-red-400 border border-red-400/40 rounded-xl flex gap-2 text-sm">
              <X size={16} />
              {error}
            </div>
          )}

          {/* Checkout Button */}
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={handleCheckout}
            disabled={loading}
            className={`mt-6 w-full py-3 rounded-xl flex justify-center items-center gap-2 
              text-white font-semibold transition-all
            ${
              loading
                ? "bg-slate-500 cursor-not-allowed"
                : "bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600"
            }`}
          >
            {loading ? (
              <>
                <div className="h-5 w-5 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
                Processing...
              </>
            ) : (
              <>
                <ShoppingCart size={16} />
                Pay ${product.price}.00
              </>
            )}
          </motion.button>

          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Secure checkout powered by Stripe.
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <Check size={16} className="text-emerald-500" /> Safe & encrypted
          </div>
        </motion.div>
      </div>
    </section>
  );
}
