// src/components/NotFoundPage.jsx
import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeftCircle } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center space-y-6">
        <div className="text-6xl font-bold text-slate-800 dark:text-white">404</div>
        <div className="text-2xl font-semibold">Page not found</div>
        <div className="text-sm text-slate-500">We couldn't find the page you're looking for.</div>
        <div className="flex items-center justify-center gap-3">
          <Link to="/" className="inline-flex items-center gap-2 px-4 py-2 rounded border">
            <ArrowLeftCircle /> Go home
          </Link>
          <Link to="/auctions" className="px-4 py-2 rounded bg-indigo-600 text-white">Browse auctions</Link>
        </div>
      </div>
    </div>
  );
}
