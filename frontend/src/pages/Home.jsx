// src/pages/Home.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import utc from "dayjs/plugin/utc";
import localizedFormat from "dayjs/plugin/localizedFormat";
import duration from "dayjs/plugin/duration";
import { Clock, Heart } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

// dayjs plugins
dayjs.extend(relativeTime);
dayjs.extend(utc);
dayjs.extend(localizedFormat);
dayjs.extend(duration);

const MOCK_AUCTIONS = [
  {
    id: "a1",
    title: "Vintage Omega Seamaster",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=6c2e6d4a9d7f3b5f6a0b7c3eaa0b2a3d",
    startPrice: 500,
    currentPrice: 1250,
    minIncrement: 25,
    endAt: dayjs().add(2, "hour").add(34, "minute").toISOString(),
    bids: 12,
    seller: "VintageSeller",
    category: "Watches",
  },
  {
    id: "a2",
    title: "Handmade Leather Messenger Bag",
    image:
      "https://images.unsplash.com/photo-1526178615530-1c8a6a3b3f3f?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=5b7b6fe8c1a4e8d4c6f2b9f8c2a8d1f0",
    startPrice: 45,
    currentPrice: 180,
    minIncrement: 5,
    endAt: dayjs().add(8, "hour").toISOString(),
    bids: 7,
    seller: "LeatherWorks",
    category: "Bags",
  },
  {
    id: "a3",
    title: "Signed First-Edition Novel",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=7aa6b6a7d6c4fafd4b8bd7b1a6b7c3d2",
    startPrice: 20,
    currentPrice: 120,
    minIncrement: 2,
    endAt: dayjs().add(1, "day").toISOString(),
    bids: 23,
    seller: "RareBooks",
    category: "Books",
  },
  {
    id: "a4",
    title: "Retro Arcade Machine (Works!)",
    image:
      "https://images.unsplash.com/photo-1546443046-ed1ce6ffd0d6?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=2c4de6c3b1b1f8a6c4e2a9b7a3b1c5d6",
    startPrice: 900,
    currentPrice: 2200,
    minIncrement: 50,
    endAt: dayjs().add(5, "hour").add(10, "minute").toISOString(),
    bids: 4,
    seller: "ArcadeHub",
    category: "Electronics",
  },
];

function Countdown({ isoEnd }) {
  // Respect user's reduced motion preference
  const shouldReduceMotion = useReducedMotion();

  const calculate = () => {
    const now = dayjs();
    const end = dayjs(isoEnd);
    const diffMs = Math.max(0, end.diff(now));

    if (diffMs === 0) return "Ended";

    const d = dayjs.duration(diffMs);
    const hours = Math.floor(d.asHours());
    const minutes = d.minutes();
    const seconds = d.seconds();

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  const [timeLeft, setTimeLeft] = useState(calculate());

  useEffect(() => {
    if (shouldReduceMotion) return; 
    const t = setInterval(() => {
      setTimeLeft(calculate());
    }, 1000);
    return () => clearInterval(t);
  }, [isoEnd, shouldReduceMotion]);

  return (
    <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
      <Clock size={14} />
      <span className="font-medium">{timeLeft}</span>
    </div>
  );
}

const listVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 8, scale: 0.995 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 24 } },
  hover: { scale: 1.02, boxShadow: "0px 10px 30px rgba(2,6,23,0.08)" },
};

function FeaturedCard({ item }) {
  return (
    <motion.article
      className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden border border-slate-100 dark:border-slate-700"
      variants={cardVariants}
      initial="hidden"
      animate="show"
      whileHover="hover"
      role="article"
      aria-labelledby={`auction-${item.id}-title`}
    >
      <Link to={`/auctions/${item.id}`} className="block">
        <div className="relative h-44 sm:h-56 bg-slate-100">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute left-3 top-3 bg-black/60 text-white text-xs px-2 py-1 rounded">
            {item.category}
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 id={`auction-${item.id}-title`} className="text-sm font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                by <span className="font-medium">{item.seller}</span>
              </p>
            </div>

            <div className="text-right">
              <div className="text-sm text-slate-600 dark:text-slate-300">Current</div>
              <div className="text-lg font-semibold text-slate-900 dark:text-white">${item.currentPrice}</div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <Countdown isoEnd={item.endAt} />

            <div className="flex items-center gap-3">
              <div className="text-xs text-slate-500 dark:text-slate-400">{item.bids} bids</div>
              <button
                className="inline-flex items-center gap-2 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-xs"
                aria-label={`Save ${item.title}`}
              >
                <Heart size={14} />
                Save
              </button>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [auctions] = useState(MOCK_AUCTIONS);

  const filtered = useMemo(() => {
    if (!query) return auctions;
    const q = query.trim().toLowerCase();
    return auctions.filter((a) => {
      return (
        a.title.toLowerCase().includes(q) ||
        a.seller.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      );
    });
  }, [query, auctions]);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="bg-gradient-to-r from-gray-700 to-indigo-900 rounded-lg text-white p-8 md:p-12 shadow-lg">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <motion.h1
              className="text-3xl md:text-4xl font-extrabold"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              Join live auctions — bid in real time
            </motion.h1>

            <motion.p className="mt-3 text-slate-100 max-w-lg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.12 }}>
              Find unique items from trusted sellers and bid in fast live auctions.
            </motion.p>

            <motion.div className="mt-6 flex flex-wrap gap-3" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                <Link to="/auctions" className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white text-indigo-700 font-semibold hover:opacity-95">
                  Browse Auctions
                </Link>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                <Link to="/create" className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-indigo-800 bg-opacity-20 text-white border border-white/20 hover:bg-indigo-700">
                  Create Auction
                </Link>
              </motion.div>
            </motion.div>
          </div>

          <div>
            <motion.div className="bg-white/10 p-4 rounded-md" initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }}>
              <label className="text-xs block mb-2">Search auctions</label>
              <div className="flex items-center gap-2">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 rounded-md px-3 py-2 bg-white/90 text-slate-900 outline-none"
                  placeholder="Search title, seller, category..."
                  aria-label="Search auctions"
                />
                <button className="px-3 py-2 rounded-md bg-white text-indigo-800 font-medium">Search</button>
              </div>
              <div className="mt-3 text-xs text-white/80">
                Try searching for <span className="font-semibold">watches</span> or <span className="font-semibold">books</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Auctions */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Featured auctions</h2>
          <div className="text-sm text-slate-500">Showing <span className="font-medium">{filtered.length}</span> items</div>
        </div>

        <motion.div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" variants={listVariants} initial="hidden" animate="show">
          {filtered.map((a) => (
            <FeaturedCard key={a.id} item={a} />
          ))}
        </motion.div>
      </section>

      {/* CTA strip */}
      <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-lg font-semibold">Ready to sell?</div>
          <div className="text-sm text-slate-500 mt-1">Create your first auction and reach bidders instantly.</div>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/create" className="px-4 py-2 rounded-md bg-indigo-600 text-white font-semibold">Create Auction</Link>
          <Link to="/auctions" className="px-4 py-2 rounded-md border border-slate-200 text-slate-700 dark:text-slate-200">Browse Auctions</Link>
        </div>
      </section>
    </div>
  );
}
