// src/pages/Login.jsx
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";

import { useNavigate, Link } from "react-router-dom";
import { firebaseLogin, firebaseGoogleSignIn } from "../features/auth/authSlice";

import { signInWithGooglePopup } from "../firebase";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Sun,
  Moon,
//   Google,
  ArrowRight,
} from "lucide-react";


export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const authState = useSelector((s) => s.auth); // { user, token, status, error }

  const { register, handleSubmit, formState: { errors }, setError } = useForm();
  const [showPwd, setShowPwd] = useState(false);
  const [loadingLocal, setLoadingLocal] = useState(false);
  const [theme, setTheme] = useState(() => {
    // initial from localStorage or prefers-color-scheme
    if (typeof window === "undefined") return "light";
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    // apply theme to document
    if (theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    // if login succeeded (authState.status becomes 'succeeded'), redirect
    if (authState.status === "succeeded" && authState.user) {
      navigate("/"); // or where you want
    }
    // show server errors in form
    if (authState.status === "failed" && authState.error) {
      // set a generic form error
      setError("root", { type: "server", message: authState.error });
      setLoadingLocal(false);
    }
  }, [authState.status, authState.user, authState.error, navigate, setError]);

  // const onSubmit = async (data) => {
  //   setLoadingLocal(true);
  //   try {
  //     // dispatch expects { email, password } as per your thunk
  //     await dispatch(loginUser({ email: data.email, password: data.password })).unwrap();
  //     // dispatch success will be handled by the effect above
  //   } catch (err) {
  //     // err typically contains payload from rejectWithValue
  //     setError("root", { type: "server", message: err?.message || "Login failed" });
  //     setLoadingLocal(false);
  //   }
  // };

  // const handleGoogle = async () => {
  //   setLoadingLocal(true);
  //   try {
  //     const result = await signInWithGooglePopup();
  //     // result.user contains firebase user info: uid, displayName, email, photoURL
  //     // TODO: Exchange Firebase token with your backend to create/return a session or JWT:
  //     // const token = await result.user.getIdToken();
  //     // POST /api/auth/firebase (token) -> returns { user, token }
  //     //
  //     // For now we'll set a mock user in Redux if you want:
  //     // dispatch(setMockUser({ user: { id: result.user.uid, name: result.user.displayName } }));
  //     //
  //     // Or implement backend endpoint to accept firebase token and return your app token.
  //     console.log("Firebase google sign-in result:", result.user);

  //     // TODO: send result.user to backend for app session; for now redirect
  //     // navigate("/");
  //     // Optionally show a toast to say "Signed in with Google (mock)"
  //     setLoadingLocal(false);
  //     // NOTE: If you want to automatically log in to backend, implement a backend endpoint that accepts the Firebase idToken.
  //   } catch (err) {
  //     console.error("Google sign-in error", err);
  //     setError("root", { type: "server", message: err.message || "Google sign-in failed" });
  //     setLoadingLocal(false);
  //   }
  // };
  // inside Login.jsx

const onSubmit = async (data) => {
  setLoadingLocal(true);
  try {
    await dispatch(firebaseLogin({ email: data.email, password: data.password })).unwrap();
    // thunk success will fill Redux and persist, effect below will navigate
  } catch (err) {
    setError("root", { type: "server", message: err || "Login failed" });
    setLoadingLocal(false);
  }
};

const handleGoogle = async () => {
  setLoadingLocal(true);
  try {
    await dispatch(firebaseGoogleSignIn()).unwrap();
    // success -> authState effect will navigate
  } catch (err) {
    setError("root", { type: "server", message: err || "Google sign-in failed" });
  } finally {
    setLoadingLocal(false);
  }
};


  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
      <div className="w-full max-w-6xl mx-auto rounded-lg shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* Left: form */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="p-8 lg:p-12 bg-white dark:bg-slate-800"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Sign in to Auctionly</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Welcome back — place bids and manage your auctions.</p>
            </div>

            {/* <button
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              aria-label="Toggle theme"
              className="inline-flex items-center gap-2 p-2 rounded border border-slate-200 dark:border-slate-700"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              <span className="text-xs">{theme === "dark" ? "Light" : "Dark"}</span>
            </button> */}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* root error */}
            <div>
              {errors.root?.message && (
                <div className="text-sm text-rose-600 bg-rose-50 dark:bg-rose-900/30 px-3 py-2 rounded">
                  {errors.root.message}
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Email</label>
              <div className="relative">
                <input
                  {...register("email", { required: "Email required" })}
                  type="email"
                  autoComplete="email"
                  className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-900"
                  placeholder="you@example.com"
                />
                <div className="absolute right-3 top-2 text-slate-400">
                  <Mail size={16} />
                </div>
              </div>
              {errors.email && <div className="text-xs text-rose-600">{errors.email.message}</div>}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Password</label>
              <div className="relative">
                <input
                  {...register("password", { required: "Password required" })}
                  type={showPwd ? "text" : "password"}
                  autoComplete="current-password"
                  className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-900"
                  placeholder="Enter password"
                />
                <button type="button" onClick={() => setShowPwd((s) => !s)} className="absolute right-3 top-2">
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <div className="text-xs text-rose-600">{errors.password.message}</div>}
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400">
                <input type="checkbox" className="rounded" /> Remember me
              </label>
              {/* <Link to="/forgot" className="text-indigo-600">Forgot?</Link> */}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={authState.status === "loading" || loadingLocal}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-indigo-600 text-white font-medium hover:bg-indigo-700"
              >
                Sign in
                <ArrowRight size={16} />
              </button>
            </div>
          </form>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
            <div className="text-xs text-slate-400">or continue with</div>
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={handleGoogle}
              className="inline-flex items-center gap-3 justify-center rounded border border-slate-200 dark:border-slate-700 px-3 py-2"
            >
              {/* <Google size={18} /> */}
              <span className="text-sm">Google</span>
            </button>

            <Link to="/register" className="inline-flex items-center gap-2 justify-center rounded border border-slate-200 dark:border-slate-700 px-3 py-2">
              <span className="text-sm">Create account</span>
            </Link>
          </div>

          <div className="mt-6 text-xs text-slate-500">
            By signing in you agree to our <Link to="/terms" className="underline">terms</Link> and <Link to="/privacy" className="underline">privacy policy</Link>.
          </div>
        </motion.div>

        {/* Right: image / illustration */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="hidden lg:flex items-center justify-center bg-gradient-to-br from-[#072C49] to-[#50A4B6] p-8"
        >
          <div className="max-w-md text-center text-white">
            <img
              src="https://i.ibb.co/xtbdG3Tq/unnamed.jpg"
              alt="bidding illustration"
              className="w-full h-64 object-cover rounded shadow-lg mb-6"
            />
            <h2 className="text-2xl font-bold">Fast, secure live bidding</h2>
            <p className="mt-3 text-sm">Join auctions, get real-time updates and win the items you love. Secure payments and trusted sellers.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
