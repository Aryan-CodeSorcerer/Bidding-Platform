// src/pages/AuctionDetailPage.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import duration from "dayjs/plugin/duration";
import { ArrowLeft, Heart, Clock, Users, MessageSquare } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import AuctionCard from "../components/AuctionCard";

dayjs.extend(relativeTime);
dayjs.extend(duration);

const MOCK_AUCTION = {
  id: "a1",
  title: "Vintage Omega Seamaster",
  images: [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=6c2e6d4a9d7f3b5f6a0b7c3eaa0b2a3d",
    "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=25c6f2b5f9a1d7c8a6b3c1e2d4f5a6b7",
  ],
  description:
    "An excellent condition Vintage Omega Seamaster. Recently serviced, runs great, original strap included.",
  seller: { id: "s1", name: "VintageSeller", rating: 4.8, totalSales: 120 },
  startPrice: 500,
  currentPrice: 1250,
  minIncrement: 25,
  reservePrice: 1000,
  endAt: dayjs().add(2, "hour").toISOString(),
  bids: 12,
  category: "Watches",
};

const MOCK_BID_HISTORY = [
  { id: "b1", bidder: "user_23", amount: 1250, at: dayjs().subtract(3, "minute").toISOString() },
  { id: "b2", bidder: "user_88", amount: 1225, at: dayjs().subtract(15, "minute").toISOString() },
  { id: "b3", bidder: "user_5", amount: 1200, at: dayjs().subtract(2, "hour").toISOString() },
];

function useCountdown(isoEnd) {
  const calc = () => {
    const now = dayjs();
    const end = dayjs(isoEnd);
    const diff = Math.max(0, end.diff(now));
    if (diff === 0) return { text: "Ended", ms: 0, ended: true };
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    return { text: `${hours}h ${minutes}m ${seconds}s`, ms: diff, ended: false };
  };

  const [state, setState] = useState(calc());
  useEffect(() => {
    const t = setInterval(() => setState(calc()), 1000);
    return () => clearInterval(t);
  }, [isoEnd]);
  return state;
}

function ImageCarousel({ images = [] }) {
  const [index, setIndex] = useState(0);
  useEffect(() => setIndex(0), [images]);
  if (!images?.length) return <div className="h-64 bg-slate-100 rounded" />;

  return (
    <div className="space-y-3">
      <div className="relative h-72 sm:h-96 bg-slate-100 overflow-hidden rounded">
        <motion.img
          key={images[index]}
          src={images[index]}
          alt={`slide-${index}`}
          className="w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
        />

        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.preventDefault();
                setIndex((i) => (i - 1 + images.length) % images.length);
              }}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded"
              aria-label="Prev image"
            >
              ‹
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                setIndex((i) => (i + 1) % images.length);
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 text-white p-2 rounded"
              aria-label="Next image"
            >
              ›
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-2">
          {images.map((src, i) => (
            <motion.button
              key={src}
              onClick={() => setIndex(i)}
              className={`w-16 h-10 rounded overflow-hidden border ${i === index ? "ring-2 ring-indigo-500" : "border-slate-200 dark:border-slate-700"}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
            >
              <img src={src} alt={`thumb-${i}`} className="w-full h-full object-cover" />
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AuctionDetailPage() {
  const { id } = useParams();
  const [auction, setAuction] = useState(MOCK_AUCTION);
  const [bids, setBids] = useState(MOCK_BID_HISTORY);
  const countdown = useCountdown(auction.endAt);
  const [bidAmount, setBidAmount] = useState(auction.currentPrice + auction.minIncrement);
  const [message, setMessage] = useState(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setAuction((a) => ({ ...a, id: id || a.id }));
  }, [id]);

  useEffect(() => {
    setBidAmount((auction.currentPrice ?? auction.startPrice) + auction.minIncrement);
  }, [auction.currentPrice, auction.startPrice, auction.minIncrement]);

  const handlePlaceBid = (e) => {
    e.preventDefault();
    setMessage(null);

    const min = (auction.currentPrice ?? auction.startPrice) + auction.minIncrement;
    if (bidAmount < min) {
      setMessage({ type: "error", text: `Bid must be at least ${min}` });
      return;
    }

    const newBid = { id: `b_${Date.now()}`, bidder: "you_mock", amount: bidAmount, at: new Date().toISOString() };
    setBids((prev) => [newBid, ...prev]);
    setAuction((prev) => ({ ...prev, currentPrice: bidAmount, bids: (prev.bids || 0) + 1 }));
    setMessage({ type: "success", text: "Your bid was placed (mock)." });
  };

  const related = useMemo(() => [MOCK_AUCTION, ...Array(3).fill(MOCK_AUCTION).map((a, i) => ({ ...a, id: `r${i}`, title: a.title + " " + (i + 1) }))], []);

  const listItem = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
        <Link to="/auctions" className="inline-flex items-center gap-2 text-sm text-slate-600">
          <ArrowLeft size={16} /> Back to auctions
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: images and description */}
        <motion.div className="lg:col-span-2" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}>
          <ImageCarousel images={auction.images} />

          <motion.div className="mt-4 bg-white dark:bg-slate-800 p-4 rounded" variants={listItem}>
            <h1 className="text-xl font-semibold">{auction.title}</h1>
            <div className="mt-2 text-sm text-slate-500">
              <span className="inline-flex items-center gap-2 mr-4">
                <Users size={14} /> Seller: <strong className="ml-1">{auction.seller.name}</strong>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={14} /> Ends: <strong className="ml-1">{dayjs(auction.endAt).format("MMM D, YYYY h:mm A")}</strong>
              </span>
            </div>

            <motion.div className="mt-4 text-sm text-slate-700 dark:text-slate-200" variants={listItem}>
              {auction.description}
            </motion.div>
          </motion.div>

          {/* Bid history */}
          <motion.div className="mt-4 bg-white dark:bg-slate-800 p-4 rounded" variants={listItem}>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">Bid history</h3>
              <div className="text-xs text-slate-500">{bids.length} entries</div>
            </div>

            <motion.ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-700" initial="hidden" animate="show">
              {bids.map((b, idx) => (
                <motion.li key={b.id} className="py-3 flex items-center justify-between" variants={listItem} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.03 }}>
                  <div className="text-sm">
                    <div className="font-medium">{b.bidder}</div>
                    <div className="text-xs text-slate-500">{dayjs(b.at).fromNow()}</div>
                  </div>
                  <div className="text-sm font-medium">${b.amount}</div>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </motion.div>

        {/* Right: bid card and seller */}
        <motion.aside className="space-y-4" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
          <motion.div className="bg-white dark:bg-slate-800 p-4 rounded shadow-sm" layout>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-500">Current bid</div>
                <motion.div className="text-2xl font-semibold" key={auction.currentPrice} initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}>${auction.currentPrice}</motion.div>
                <div className="text-xs text-slate-400 mt-1">+${auction.minIncrement} min increment</div>
              </div>

              <div className="text-right">
                <div className="text-xs text-slate-500">Time left</div>
                <div className="text-sm font-medium text-slate-900 dark:text-white">
                  <Clock size={16} className="inline-block mr-2" />{countdown.text}
                </div>
              </div>
            </div>

            {auction.reservePrice && (
              <div className="mt-3 text-xs">
                <span className={`inline-block px-2 py-1 rounded ${auction.currentPrice >= auction.reservePrice ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                  Reserve {auction.currentPrice >= auction.reservePrice ? "met" : "not met"} (${auction.reservePrice})
                </span>
              </div>
            )}

            <motion.form onSubmit={handlePlaceBid} className="mt-4 space-y-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <label className="block text-xs">Your bid (USD)</label>
              <motion.input
                type="number"
                value={bidAmount}
                onChange={(e) => setBidAmount(Number(e.target.value))}
                className="w-full rounded border border-slate-200 dark:border-slate-700 px-3 py-2 bg-white dark:bg-slate-900"
                min={(auction.currentPrice ?? auction.startPrice) + auction.minIncrement}
                whileTap={{ scale: 0.995 }}
              />

              <motion.button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-indigo-800 text-white font-medium" whileTap={{ scale: 0.98 }}>
                Place bid
              </motion.button>

              <div className="text-xs text-slate-500">By placing a bid you agree to our <Link to="/terms" className="underline">terms</Link>.</div>

              {message && (
                <motion.div className={`text-sm mt-2 ${message.type === "error" ? "text-rose-600" : "text-green-600"}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{message.text}</motion.div>
              )}
            </motion.form>
          </motion.div>

          <motion.div className="bg-white dark:bg-slate-800 p-4 rounded" whileHover={!reduceMotion ? { scale: 1.01 } : {}}>
            <h4 className="text-sm font-semibold">Seller</h4>
            <div className="mt-3 flex items-center justify-between">
              <div>
                <div className="font-medium">{auction.seller.name}</div>
                <div className="text-xs text-slate-500">{auction.seller.totalSales} sales • {auction.seller.rating} ★</div>
              </div>
              <div className="flex items-center gap-2">
                <motion.button className="inline-flex items-center gap-2 px-3 py-1 rounded border border-slate-200 dark:border-slate-700 text-sm" whileTap={{ scale: 0.98 }}>
                  <MessageSquare size={14} /> Contact
                </motion.button>
                <motion.button className="inline-flex items-center gap-2 px-3 py-1 rounded border border-slate-200 dark:border-slate-700 text-sm" whileTap={{ scale: 0.98 }}>
                  <Heart size={14} /> Follow
                </motion.button>
              </div>
            </div>
          </motion.div>

          <motion.div className="bg-white dark:bg-slate-800 p-3 rounded" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h4 className="text-sm font-semibold mb-3">Related auctions</h4>
            <motion.div className="grid grid-cols-1 gap-3" layout>
              {related.slice(0, 3).map((r, i) => (
                <motion.div key={r.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                  <AuctionCard key={r.id} item={{ ...r, currentPrice: r.currentPrice }} onQuickBid={() => {}} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.aside>
      </div>
    </div>
  );
}
