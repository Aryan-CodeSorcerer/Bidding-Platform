// src/components/Header.jsx
import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { firebaseLogout } from "../features/auth/authSlice";

import {
  Menu as MenuIcon,
  X as XIcon,
  User as UserIcon,
  LogOut as LogOutIcon,
  LogIn as LogInIcon,
  Home as HomeIcon,
  PlusCircle as PlusIcon,
  Search as SearchIcon,
  Sun as SunIcon,
  Moon as MoonIcon,
} from "lucide-react";

import { User } from "../User";

export default function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((s) => s.auth);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    try {
      const stored = localStorage.getItem("theme");
      if (stored === "dark" || stored === "light") return stored;
    } catch (e) {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    if (typeof document === "undefined") return;
    const html = document.documentElement;
    if (theme === "dark") html.classList.add("dark");
    else html.classList.remove("dark");
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));


  const handleLogout = () => {
    
    dispatch(firebaseLogout());

    setUserMenuOpen(false);
  };

  const goToLogin = () => navigate("/login");

  const navItems = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium ${
            isActive
              ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white"
              : "text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
          }`
        }
        onClick={() => setMobileOpen(false)}
      >
        <HomeIcon size={16} /> Home
      </NavLink>

      <NavLink
        to="/auctions"
        className={({ isActive }) =>
          `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium ${
            isActive
              ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white"
              : "text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"
          }`
        }
        onClick={() => setMobileOpen(false)}
      >
        <SearchIcon size={16} /> Auctions
      </NavLink>
    </>
  );

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          <div className="flex items-center gap-4">
            <button
              className="inline-flex items-center p-2 rounded-md md:hidden text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
            </button>

            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-gradient-to-br to-indigo-600 flex items-center justify-center text-white font-bold">
              <img className="h-full" src="https://i.ibb.co/bRmZL6S1/image.png" alt="" />
              </div>
              <div className="hidden sm:block">
                <div className="text-lg font-semibold text-slate-900 dark:text-white">Auctionly</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Live bidding platform</div>
              </div>
            </Link>
          </div>

          
          <nav className="hidden md:flex md:items-center md:space-x-2">{navItems}</nav>

          
          <div className="flex items-center gap-3">
           
            <button
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {theme === "dark" ? <SunIcon size={18} /> : <MoonIcon size={18} />}
            </button>

            <Link to="/create" className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-md bg-indigo-800 text-white text-sm font-medium hover:bg-indigo-700">
              <PlusIcon size={16} /> Create Auction
            </Link>

           
            {auth?.user ? (
              <div className="relative">
                <button onClick={() => setUserMenuOpen((v) => !v)} className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-slate-50 dark:hover:bg-slate-800">
                  <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-sm font-medium text-slate-700 dark:text-slate-200">
                    {auth.user.displayName?.[0]?.toUpperCase() || "U"}
                  </div>
                  <div className="hidden sm:flex flex-col text-left"> 
                    <span className="text-sm font-medium text-slate-900 dark:text-white">{auth.user.displayName || auth.user.name}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">View profile</span>
                  </div>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md shadow-lg py-1 z-50">
                    <Link to="/profile" className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900" onClick={() => setUserMenuOpen(false)}>
                      <UserIcon size={16} /> Profile
                    </Link>
                    <button onClick={handleLogout} className="w-full text-left flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900">
                      <LogOutIcon size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                
                <button onClick={goToLogin} className="inline-flex items-center bg-indigo-800 gap-2 px-3 py-2 rounded-md border border-black text-sm font-medium text-slate-100 hover:bg-indigo-700">
                 <User/> Log In
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="px-4 py-3 space-y-2">{navItems}</div>
          <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-800">
            {auth?.user ? (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-sm font-medium text-slate-700 dark:text-slate-200">{auth.user.displayName?.[0]?.toUpperCase() || "U"}</div>
                  <div>
                    <div className="text-sm font-medium text-slate-900 dark:text-white">{auth.user.displayName || auth.user.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Member</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} className="inline-flex items-center justify-center p-2 rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800">
                    {theme === "dark" ? <SunIcon size={18} /> : <MoonIcon size={18} />}
                  </button>

                  <button onClick={handleLogout} className="inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50">
                    <LogOutIcon size={16} /> Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button onClick={goToLogin} className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50">
                  <LogInIcon size={16} /> Log In
                </button>

                <button onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} className="inline-flex items-center justify-center p-2 rounded-md text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800">
                  {theme === "dark" ? <SunIcon size={18} /> : <MoonIcon size={18} />}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
