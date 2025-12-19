// src/components/Layout.jsx
import Header from "./Header";
import Footer from "./Footer";
import SupportChat from "./SupportChat";

export default function Layout({ children }) {

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="w-full">{children}</div>
      </main>
      <SupportChat/>
      <Footer/>
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-sm text-slate-500 dark:text-slate-400">
          ©  {new Date().getFullYear()} Auctionly - All rights reserved.
        </div>
      </footer>
    </div>
  );
}
