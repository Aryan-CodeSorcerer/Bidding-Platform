// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";


export default function Footer({
  bids = "1,50,000",
  members = "10,376",
  feedbacks = "8942",
}) {
  return (
  <footer className="border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded flex items-center justify-center bg-indigo-600 text-white">
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M3 12h6l3-8 3 16 3-8 3 8" />
              </svg>
            </div>

            <div className="text-xl font-bold text-slate-900 dark:text-white">
              Auctionly
            </div>
          </div>

          <p className="mt-6 text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
            Unlock treasures through exhilarating auctions. Your gateway to rare
            finds and captivating experiences awaits.
          </p>

          <div className="mt-6 flex items-center gap-3">
            <Mail className="text-slate-700 dark:text-slate-200" size={20} />
            <a
              href="mailto:support@example.com"
              className="text-slate-900 dark:text-white text-lg font-medium"
            >
              support@example.com
            </a>
          </div>
        </div>

        {/* Middle columns */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {/* Sitemap */}
          <div>
            <h4 className="text-slate-900 dark:text-white font-semibold mb-3">
              Sitemap
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/blog" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-700">Blog</Link></li>
              <li><Link to="/faqs" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-700">FAQS</Link></li>
              <li><Link to="/about" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-700">About</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-slate-900 dark:text-white font-semibold mb-3">
              Categories
            </h4>
            <ul className="space-y-2 text-sm">
              {["music","jewellery","real-estate","vehicle","clothes","sports"].map((c) => (
                <li key={c}>
                  <Link
                    to={`/category/${c}`}
                    className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-700"
                  >
                    {c.replace("-", " ").replace(/^\w/, x => x.toUpperCase())}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-slate-900 dark:text-white font-semibold mb-3">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                ["My Account", "/profile"],
                ["Bid History", "/bid-history"],
                ["Checkout", "/checkout"],
                ["Payment", "/stripe"],
                ["Winner", "/winner"],
              ].map(([label, link]) => (
                <li key={label}>
                  <Link
                    to={link}
                    className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-700"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-slate-900 dark:text-white font-semibold mb-3">
              Legal
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/privacy" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-700">Privacy Policy</Link></li>
              <li><Link to="/cookies" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-700">Cookies Policy</Link></li>
              <li><Link to="/terms" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-700">Terms Of Service</Link></li>
            </ul>
          </div>
        </div>
      </div>

      
      <div className="border-t border-slate-200 dark:border-slate-700 my-8" />

      {/* Social + Stats */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Social */}
        <div className="flex items-center gap-3">
          <SocialButton><FacebookIcon /></SocialButton>
          <SocialButton><TwitterIcon /></SocialButton>
          <SocialButton><PinterestIcon /></SocialButton>
          <SocialButton><InstagramIcon /></SocialButton>
        </div>

        {/* Stats */}
        <div className="flex-1 flex items-center justify-center gap-12 text-center ">
          <Stat label="Bids" value={bids} />
          <Stat label="Members" value={members} />
          <Stat label="Feedbacks" value={feedbacks} />
        </div>

      </div>
    </div>
  </footer>
);

}

/* ---------- small subcomponents ---------- */

function SocialButton({ children, href = "#", ariaLabel }) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      target="_blank"
      rel="noopener noreferrer"
      className="
        w-11 h-11 
        flex items-center justify-center 
        rounded-full 
        bg-slate-200 dark:bg-slate-700 
        text-slate-700 dark:text-slate-200 
        hover:bg-indigo-700 dark:hover:bg-indigo-7500 
        hover:text-white 
        transition-all duration-200
      "
    >
      {children}
    </a>
  );
}


function Stat({ label, value }) {
  return (
    <div className="text-center">
      <div className="text-2xl md:text-3xl font-extrabold text-indigo-700">{value}</div>
      <div className="text-sm  text-slate-600 dark:text-slate-300 mt-1">{label}</div>
    </div>
  );
}

/* ---------- inline SVG icons (keeps dependency small) ---------- */

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden>
      <path d="M22 12.07C22 6.49 17.52 2 11.94 2 6.35 2 2 6.49 2 12.07 2 17.1 5.66 21.19 10.5 22v-7.02H8.1v-2.9h2.4V9.3c0-2.37 1.4-3.67 3.55-3.67 1.03 0 2.1.18 2.1.18v2.31h-1.18c-1.16 0-1.52.72-1.52 1.46v1.76h2.59l-.41 2.9h-2.18V22C18.34 21.2 22 17.1 22 12.07z"/>
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden>
      <path d="M22.46 6c-.77.34-1.6.57-2.46.67.89-.53 1.57-1.36 1.89-2.35-.84.5-1.77.86-2.76 1.06A4.12 4.12 0 0 0 11.4 9.3c0 .32.04.64.1.94-3.42-.17-6.45-1.8-8.48-4.28-.35.6-.55 1.29-.55 2.03 0 1.4.71 2.63 1.78 3.35-.66-.02-1.29-.2-1.84-.5v.05c0 1.95 1.38 3.57 3.22 3.94-.34.09-.7.14-1.07.14-.26 0-.52-.02-.77-.07.52 1.63 2.03 2.82 3.82 2.86A8.27 8.27 0 0 1 2 19.54 11.66 11.66 0 0 0 8.16 21c7.55 0 11.68-6.27 11.68-11.7v-.53c.8-.58 1.5-1.3 2.05-2.13-.74.33-1.53.56-2.36.66z"/>
    </svg>
  );
}

function PinterestIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden>
      <path d="M12 2C7.03 2 3 6.03 3 11c0 3.2 1.84 5.96 4.46 7.36-.06-.63-.1-1.6.02-2.29.11-.62.72-3.95.72-3.95s-.18-.36-.18-.9c0-.84.49-1.47 1.1-1.47.52 0 .77.39.77.86 0 .52-.33 1.3-.5 2.03-.14.6.3 1.1.89 1.1 1.06 0 1.87-1.13 1.87-2.77 0-1.45-1.05-2.46-2.55-2.46-1.74 0-2.78 1.3-2.78 2.64 0 .53.2 1.1.45 1.41.05.06.06.11.04.17-.05.19-.17.6-.19.69-.03.1-.1.13-.23.08-.85-.39-1.39-1.64-1.39-2.64 0-2.14 1.56-4.11 4.5-4.11 2.36 0 3.61 1.69 3.61 3.51 0 2.62-1.45 4.59-3.58 4.59-.7 0-1.36-.36-1.58-.79l-.43 1.65c-.16.62-.59 1.4-.88 1.88.66.2 1.36.31 2.08.31 4.97 0 9-4.03 9-9S16.97 2 12 2z"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden>
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.5A4.5 4.5 0 1 0 16.5 13 4.5 4.5 0 0 0 12 8.5zm6.87-2.6a1.12 1.12 0 1 1-1.12-1.12 1.12 1.12 0 0 1 1.12 1.12z"/>
    </svg>
  );
}
