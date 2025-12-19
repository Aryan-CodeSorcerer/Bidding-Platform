// src/pages/AuctionsListPage.jsx
import React, { useMemo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import { Clock, ChevronLeft, ChevronRight, Filter } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import duration from "dayjs/plugin/duration";
import AuctionCard from "../components/AuctionCard";

// dayjs plugins
dayjs.extend(duration);


const MOCK_AUCTIONS = [
  /* same mocks as before */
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
  {
    id: "a5",
    title: "Limited Edition Sneakers",
    image:
      "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=25c6f2b5f9a1d7c8a6b3c1e2d4f5a6b7",
    startPrice: 100,
    currentPrice: 420,
    minIncrement: 10,
    endAt: dayjs().add(12, "hour").toISOString(),
    bids: 31,
    seller: "SneakerStore",
    category: "Fashion",
  },
  {
    id: "a6",
    title: "Mid-century Lounge Chair",
    image:
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=9f5c6b2e7d8c4e2a1b3f0d7c6e5a4b3c",
    startPrice: 250,
    currentPrice: 680,
    minIncrement: 20,
    endAt: dayjs().add(3, "day").toISOString(),
    bids: 9,
    seller: "RetroHome",
    category: "Furniture",
  },
];

const listVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

// const cardVariants = {
//   hidden: { opacity: 0, y: 8, scale: 0.995 },
//   show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 280, damping: 24 } },
//   hover: { scale: 1.02 },
// };

// function Countdown({ isoEnd }) {
//   const shouldReduceMotion = useReducedMotion();

//   const calculate = () => {
//     const now = dayjs();
//     const end = dayjs(isoEnd);
//     const diff = Math.max(0, end.diff(now));
//     if (diff === 0) return "Ended";

//     const hours = Math.floor(diff / (1000 * 60 * 60));
//     if (hours > 23) {
//       return `${Math.floor(hours / 24)}d ${hours % 24}h`;
//     }
//     const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
//     return `${hours}h ${minutes}m`;
//   };

//   const [timeLeft, setTimeLeft] = useState(calculate());

//   useEffect(() => {
//     if (shouldReduceMotion) return;
//     const t = setInterval(() => setTimeLeft(calculate()), 1000);
//     return () => clearInterval(t);
//   }, [isoEnd, shouldReduceMotion]);

//   return (
//     <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
//       <Clock size={16} />
//       <span className="font-medium">{timeLeft}</span>
//     </div>
//   );
// }

// function AuctionCard({ item, onQuickBid }) {
//   return (
//     <motion.article
//       className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
//       variants={cardVariants}
//       initial="hidden"
//       animate="show"
//       whileHover="hover"
//       layout
//     >
//       <Link to={`/auctions/${item.id}`} className="block">
//         <div className="relative h-48 bg-slate-100">
//           <img src={item.image} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
//           <div className="absolute left-3 top-3 bg-black/60 text-white text-xs px-2 py-1 rounded">{item.category}</div>
//         </div>

//         <div className="p-4">
//           <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</h3>
//           <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">by {item.seller}</p>

//           <div className="mt-3 flex items-center justify-between">
//             <div>
//               <div className="text-xs text-slate-500">Current Bid</div>
//               <div className="text-lg font-semibold">${item.currentPrice}</div>
//             </div>

//             <div className="text-right">
//               <div className="text-xs text-slate-500">{item.bids} bids</div>
//               <Countdown isoEnd={item.endAt} />
//             </div>
//           </div>
//         </div>
//       </Link>

//       <div className="p-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between gap-3">
//         <motion.button
//           onClick={() => onQuickBid(item.id)}
//           className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-indigo-800 text-white text-sm font-medium hover:bg-indigo-700"
//           whileTap={{ scale: 0.97 }}
//           aria-label={`Quick bid ${item.title}`}
//         >
//           Quick Bid +{item.minIncrement}
//         </motion.button>

//         <Link to={`/auctions/${item.id}`} className="text-sm text-slate-700 dark:text-slate-200 hover:underline">View details</Link>
//       </div>
//     </motion.article>
//   );
// }

export default function AuctionsListPage() {
  const [auctions] = useState(MOCK_AUCTIONS);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("endingSoon");
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 6;

  const categories = useMemo(() => ["All", ...Array.from(new Set(auctions.map((a) => a.category)))], [auctions]);

  const filtered = useMemo(() => {
    let list = auctions.slice();
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((a) => a.title.toLowerCase().includes(q) || a.seller.toLowerCase().includes(q));
    }
    if (category !== "All") list = list.filter((a) => a.category === category);

    if (sortBy === "endingSoon") {
      list.sort((x, y) => new Date(x.endAt) - new Date(y.endAt));
    } else if (sortBy === "highest") {
      list.sort((x, y) => y.currentPrice - x.currentPrice);
    }

    return list;
  }, [auctions, query, category, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  const [quickBids, setQuickBids] = useState({});
  const onQuickBid = (id) => {
    setQuickBids((prev) => {
      const item = auctions.find((a) => a.id === id);
      const newPrice = item.currentPrice + item.minIncrement;
      return { ...prev, [id]: newPrice };
    });

    setTimeout(() => {
      setQuickBids((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }, 1200);
  };

  useEffect(() => setPage(1), [query, category, sortBy]);

  return (
    <div className="space-y-6">
      {/* Header controls */}
      <motion.div className="flex flex-col md:flex-row items-start md:items-center md:justify-between gap-4" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
        <div className="w-full md:w-2/3 flex items-center gap-3">
          <div className="relative flex-1">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search auctions, sellers, categories..."
              className="w-full rounded-md border border-slate-200 dark:border-slate-700 px-4 py-2 bg-white dark:bg-slate-800"
            />
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <motion.button whileTap={{ scale: 0.97 }} className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 text-sm">
              <Filter size={16} /> Filters
            </motion.button>
          </div>
        </div>

        <motion.div className="flex items-center gap-3 w-full md:w-auto" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-md border border-slate-200 dark:border-slate-700 px-3 py-2 bg-white dark:bg-slate-800 text-sm">
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="rounded-md border border-slate-200 dark:border-slate-700 px-3 py-2 bg-white dark:bg-slate-800 text-sm">
            <option value="endingSoon">Ending soon</option>
            <option value="highest">Highest bid</option>
          </select>
        </motion.div>
      </motion.div>

      {/* List */}
      <div>
        {filtered.length === 0 ? (
          <motion.div className="rounded-md p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            No auctions found. Try a different filter.
          </motion.div>
        ) : (
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" variants={listVariants} initial="hidden" animate="show" layout>
            {paged.map((a) => {
              const optimisticPrice = quickBids[a.id];
              const displayPrice = optimisticPrice ?? a.currentPrice;
              return <AuctionCard key={a.id} item={{ ...a, currentPrice: displayPrice }} onQuickBid={onQuickBid} />;
            })}
          </motion.div>
        )}
      </div>

      {/* Pagination */}
      <motion.div className="flex items-center justify-between" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
        <div className="text-sm text-slate-600">Showing <span className="font-medium">{filtered.length}</span> results</div>

        <div className="flex items-center gap-2">
          <motion.button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-sm disabled:opacity-50"
            whileTap={{ scale: 0.97 }}
          >
            <ChevronLeft size={16} /> Prev
          </motion.button>

          <div className="px-3 py-1 border border-slate-200 dark:border-slate-700 rounded-md text-sm">Page {page} of {totalPages}</div>

          <motion.button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-sm disabled:opacity-50"
            whileTap={{ scale: 0.97 }}
          >
            Next <ChevronRight size={16} />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
