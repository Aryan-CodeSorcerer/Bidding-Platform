// src/components/AuctionCard.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Clock } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import dayjs from "dayjs";



const cardVariants = {
  hidden: { opacity: 0, y: 8, scale: 0.995 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 280, damping: 24 } },
  hover: { scale: 1.02 },
};

function normalizeToDayjs(input) {
  if (input === null || input === undefined) return null;
 
  if (input && typeof input === "object" && typeof input.isSame === "function") return input;
  if (input instanceof Date) return dayjs(input);
  if (typeof input === "number") return dayjs(input);
  if (typeof input === "string") return dayjs(input);
  
  try {
    return dayjs(input);
  } catch {
    return null;
  }
}

function Countdown({ isoEnd }) {
  const shouldReduceMotion = useReducedMotion();
  const endRef = useRef(null);
  const intervalRef = useRef(null);

  
  useEffect(() => {
    const end = normalizeToDayjs(isoEnd);
    endRef.current = end && end.isValid() ? end.valueOf() : null; 
  }, [isoEnd]);

  const formatDiff = (diffMs) => {
  if (diffMs <= 0) return "Ended";

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

  if (days > 0) return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  if (hours > 0) return `${hours}h ${minutes}m ${seconds}s`;
  if (minutes > 0) return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
};


  const calculate = () => {
    const endMs = endRef.current;
    if (!endMs) return "—";
    const nowMs = Date.now();
    const diff = Math.max(0, endMs - nowMs);
    return formatDiff(diff);
  };

  const [timeLeft, setTimeLeft] = useState(calculate);

  useEffect(() => {
    
    setTimeLeft(calculate());

    
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft(calculate());
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
    
  }, [isoEnd, shouldReduceMotion]);

  return (
    <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
      <Clock size={16} />
      <span className="font-medium">{timeLeft}</span>
    </div>
  );
}

export default function AuctionCard({ item = {}, onQuickBid = () => {} }) {
  const sellerName = typeof item.seller === "string" ? item.seller : item.seller?.name ?? "Seller";

  return (
    <motion.article
      className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
      variants={cardVariants}
      initial="hidden"
      animate="show"
      whileHover="hover"
      layout
    >
      <Link to={`/auctions/${item.id}`} className="block">
        <div className="relative h-48 bg-slate-100">
          <img src={item.image} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute left-3 top-3 bg-black/60 text-white text-xs px-2 py-1 rounded">
            {item.category}
          </div>
        </div>

        <div className="p-4">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">by {sellerName}</p>

          <div className="mt-3 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-500">Current Bid</div>
              <div className="text-lg font-semibold">${item.currentPrice ?? "—"}</div>
            </div>

            <div className="text-right">
              <div className="text-xs text-slate-500">{item.bids ?? 0} bids</div>
              <Countdown isoEnd={item.endAt} />
            </div>
          </div>
        </div>
      </Link>

      <div className="p-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between gap-3">
        <motion.button
          onClick={(e) => {
            e.preventDefault(); 
            onQuickBid(item.id);
          }}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-indigo-800 text-white text-sm font-medium hover:bg-indigo-700"
          whileTap={{ scale: 0.97 }}
          aria-label={`Quick bid ${item.title}`}
        >
          Quick Bid +{item.minIncrement ?? 0}
        </motion.button>

        <Link to={`/auctions/${item.id}`} className="text-sm text-slate-700 dark:text-slate-200 hover:underline">
          View details
        </Link>
      </div>
    </motion.article>
  );
}
