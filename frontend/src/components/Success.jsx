import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const Success = () => {
  useEffect(() => {
    const timeout = setTimeout(() => {
      import("canvas-confetti").then((confetti) => {
        confetti.default({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
        });
      });
    }, 200);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center p-6 bg-gray-100 dark:bg-slate-800 transition-colors duration-300">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 130, damping: 12 }}
        className="max-w-md w-full bg-white/70 dark:bg-slate-900/60 backdrop-blur-2xl shadow-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-10 text-center"
      >
        <motion.div
          initial={{ rotate: -30, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="flex justify-center"
        >
          <CheckCircle className="text-emerald-500" size={70} />
        </motion.div>

        <h1 className="mt-5 text-3xl font-bold text-slate-800 dark:text-white">
          Payment Successful!
        </h1>

        <p className="mt-3 text-slate-600 dark:text-slate-400">
          Thank you for your purchase.  
          Your order has been processed securely.
        </p>

        <div className="mt-6">
          <motion.a
            href="/"
            whileTap={{ scale: 0.95 }}
            className="inline-block px-6 py-3 rounded-xl bg-slate-900 dark:bg-slate-700 
            text-white font-medium hover:bg-slate-800 dark:hover:bg-slate-600 transition"
          >
            Continue Shopping
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};

export default Success;
