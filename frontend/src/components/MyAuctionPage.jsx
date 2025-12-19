// src/components/MyAuctionsPage.jsx
import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import dayjs from "dayjs";
import AuctionCard from "../components/AuctionCard";
import { Pencil, Trash2 } from "lucide-react";


export default function MyAuctionsPage() {
  const auth = useSelector((s) => s.auth);
  const user = auth?.user || { id: "u_guest", displayName: "guest" };

  
  const MOCK_MY = useMemo(
    () => [
      {
        id: "m1",
        title: "Vintage Omega Seamaster",
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=6c2e6d4a9d7f3b5f6a0b7c3eaa0b2a3d",
        currentPrice: 1250,
        minIncrement: 25,
        endAt: dayjs().add(5, "hour").toISOString(),
        bids: 12,
        seller: user.displayName || user.name,
        category: "Watches",
        status: "live",
      },
      {
        id: "m2",
        title: "Retro Arcade Machine",
        image:
          "https://images.unsplash.com/photo-1546443046-ed1ce6ffd0d6?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=2c4de6c3b1b1f8a6c4e2a9b7a3b1c5d6",
        currentPrice: 0,
        minIncrement: 50,
        endAt: dayjs().add(2, "day").toISOString(),
        bids: 0,
        seller: user.displayName || user.name,
        category: "Electronics",
        status: "upcoming",
      },
      {
        id: "m3",
        title: "Handmade Leather Messenger Bag",
        image:
          "https://images.unsplash.com/photo-1526178615530-1c8a6a3b3f3f?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=5b7b6fe8c1a4e8d4c6f2b9f8c2a8d1f0",
        currentPrice: 180,
        minIncrement: 5,
        endAt: dayjs().subtract(2, "day").toISOString(),
        bids: 7,
        seller: user.displayName || user.name,
        category: "Bags",
        status: "ended",
      },
    ],
    [user]
  );

  const [filter, setFilter] = useState("all"); 
  const [editing, setEditing] = useState(null); 
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = useMemo(() => {
    if (filter === "all") return MOCK_MY;
    return MOCK_MY.filter((a) => a.status === filter);
  }, [MOCK_MY, filter]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">My Auctions</h1>
        <div className="flex items-center gap-2">
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded border px-3 py-2 bg-white dark:bg-slate-800">
            <option value="all">All</option>
            <option value="live">Live</option>
            <option value="upcoming">Upcoming</option>
            <option value="ended">Ended</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((a) => (
          <div key={a.id} className="relative">
            <AuctionCard item={a} onQuickBid={() => {}} />
            <div className="absolute right-3 top-3 flex gap-2">
              <button onClick={() => setEditing(a)} className="px-2 py-1 rounded bg-yellow-100 text-yellow-800 text-xs flex items-center gap-1">
                <Pencil size={12} /> Edit
              </button>
              <button onClick={() => setConfirmDelete(a)} className="px-2 py-1 rounded bg-rose-100 text-rose-700 text-xs flex items-center gap-1">
                <Trash2 size={12} /> Delete
              </button>
            </div>
            <div className="absolute left-3 top-3">
              <span
                className={`text-xs px-2 py-1 rounded ${a.status === "live" ? "bg-emerald-100 text-emerald-800" : a.status === "upcoming" ? "bg-blue-100 text-blue-800" : "bg-slate-100 text-slate-700"}`}
              >
                {a.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 w-full max-w-xl">
            <h3 className="text-lg font-semibold mb-3">Edit auction (UI-only)</h3>
            <div className="space-y-3">
              <label className="text-xs block">Title</label>
              <input defaultValue={editing.title} className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-900" />
              <label className="text-xs block">End time</label>
              <input defaultValue={dayjs(editing.endAt).format("YYYY-MM-DDTHH:mm")} type="datetime-local" className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-900" />
              <div className="flex items-center justify-end gap-2">
                <button onClick={() => setEditing(null)} className="px-3 py-2 rounded border">Cancel</button>
                <button onClick={() => { setEditing(null); }} className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button>
              </div>
            </div>
          </div>
        </div>
      )}

      
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-3">Delete auction?</h3>
            <p className="text-sm text-slate-600 mb-4">This will only simulate deletion (UI-only).</p>
            <div className="flex items-center justify-end gap-2">
              <button onClick={() => setConfirmDelete(null)} className="px-3 py-2 rounded border">Cancel</button>
              <button onClick={() => {  setConfirmDelete(null); }} className="px-4 py-2 bg-rose-600 text-white rounded">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
