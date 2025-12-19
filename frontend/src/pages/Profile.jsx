// src/pages/Profile.jsx
import React, { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { Edit2, Trash2, Mail, User as UserIcon, Star } from "lucide-react";
import AuctionCard from "../components/AuctionCard";
import { setMockUser } from "../features/auth/authSlice";
import { useForm } from "react-hook-form";
import dayjs from "dayjs";


export default function Profile() {
  const dispatch = useDispatch();
  const auth = useSelector((s) => s.auth);
  const user = auth?.user || { id: "u_guest", name: "Guest", displayName: "guest" };

  // MOCK DATA: saved auctions & own auctions
  const MOCK_SAVED = useMemo(
    () => [
      {
        id: "s1",
        title: "Signed First-Edition Novel",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=7aa6b6a7d6c4fafd4b8bd7b1a6b7c3d2",
        currentPrice: 120,
        minIncrement: 2,
        endAt: dayjs().add(1, "day").toISOString(),
        bids: 5,
        seller: "RareBooks",
        category: "Books",
      },
    ],
    []
  );

  const MOCK_OWN = useMemo(
    () => [
      {
        id: "o1",
        title: "Vintage Omega Seamaster",
        image:
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=6c2e6d4a9d7f3b5f6a0b7c3eaa0b2a3d",
        currentPrice: 1250,
        minIncrement: 25,
        endAt: dayjs().add(2, "hour").toISOString(),
        bids: 12,
        seller: user.displayName || user.name,
        category: "Watches",
        status: "live",
      },
      {
        id: "o2",
        title: "Handmade Leather Messenger Bag",
        image:
          "https://images.unsplash.com/photo-1526178615530-1c8a6a3b3f3f?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=5b7b6fe8c1a4e8d4c6f2b9f8c2a8d1f0",
        currentPrice: 180,
        minIncrement: 5,
        endAt: dayjs().subtract(1, "day").toISOString(),
        bids: 7,
        seller: user.displayName || user.name,
        category: "Bags",
        status: "ended",
      },
    ],
    [user]
  );

  // edit profile modal state
  const [editOpen, setEditOpen] = useState(false);
  const { register, handleSubmit } = useForm({
    defaultValues: {
      name: user.name || "",
      displayName: user.displayName || "",
      email: user.email || "",
    },
  });

  const onSubmit = (data) => {
    // UI-only: update mock user in Redux so header updates.
    dispatch(setMockUser({ user: { ...user, ...data } }));
    setEditOpen(false);
    // TODO: call API PATCH /api/users/:id to persist changes
  };

  return (
    <div className="space-y-6">
      {/* header */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-2xl font-bold text-slate-700 dark:text-slate-200">
            {user.displayName?.[0]?.toUpperCase() || user.name?.[0]?.toUpperCase() || "U"}
          </div>
          <div>
            <div className="text-xl font-semibold">{user.displayName || user.name}</div>
            <div className="text-sm text-slate-500 mt-1">{user.email || "no-email@example.com"}</div>
            <div className="text-xs text-slate-500 mt-1">Member since Jan 2024</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => setEditOpen(true)} className="inline-flex items-center gap-2 px-3 py-2 rounded border">
            <Edit2 size={16} /> Edit profile
          </button>
          <Link to="/my-auctions" className="inline-flex items-center gap-2 px-3 py-2 rounded bg-indigo-600 text-white">
            Manage auctions
          </Link>
        </div>
      </div>

      {/* Saved auctions */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Saved auctions</h2>
          <div className="text-sm text-slate-500">{MOCK_SAVED.length} items</div>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_SAVED.map((a) => (
            <AuctionCard key={a.id} item={a} onQuickBid={() => {}} />
          ))}
        </div>
      </section>

      {/* Own auctions */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Your auctions</h2>
          <div className="text-sm text-slate-500">{MOCK_OWN.length} items</div>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_OWN.map((a) => (
            <div key={a.id} className="relative">
              <AuctionCard item={a} onQuickBid={() => {}} />
              <div className="absolute right-3 top-3 flex gap-2">
                <button className="px-2 py-1 rounded bg-yellow-100 text-yellow-800 text-xs">Edit</button>
                <button className="px-2 py-1 rounded bg-rose-100 text-rose-700 text-xs">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Edit modal */}
      {editOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 w-full max-w-lg">
            <h3 className="text-lg font-semibold mb-3">Edit profile</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
              <div>
                <label className="text-xs block mb-1">Full name</label>
                <input {...register("name")} className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-900" />
              </div>
              <div>
                <label className="text-xs block mb-1">Display name</label>
                <input {...register("displayName")} className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-900" />
              </div>
              <div>
                <label className="text-xs block mb-1">Email</label>
                <input {...register("email")} className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-900" />
              </div>

              <div className="flex items-center justify-end gap-3">
                <button type="button" onClick={() => setEditOpen(false)} className="px-3 py-2 rounded border">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
