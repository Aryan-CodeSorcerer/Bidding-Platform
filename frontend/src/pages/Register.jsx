// src/pages/RegisterPage.jsx
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { firebaseRegister, firebaseGoogleSignIn } from "../features/auth/authSlice";

import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
//   User as UserIcon,
//   Google,
  Sun,
  Moon,
  ArrowRight,
} from "lucide-react";
import { signInWithGooglePopup } from "../firebase";
import { setMockUser, setCredentials } from "../features/auth/authSlice";

/**

 * Notes:
 * - Replace /api/auth/register with your real backend endpoint.
 */

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors }, setError } = useForm();
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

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

  // const onSubmit = async (data) => {
  //   setLoading(true);
  //   try {
  //     // Try to register against backend. Expecting { user, token } in response.
  //     const resp = await axios.post("/api/auth/register", {
  //       name: data.name,
  //       email: data.email,
  //       password: data.password,
  //     });
  //     const payload = resp.data;

  //     // If backend returns user+token, store in Redux
  //     if (payload?.user) {
  //       // Use setCredentials reducer to store user and token (slice must export it)
  //       dispatch(setCredentials({ user: payload.user, token: payload.token }));
  //       navigate("/");
  //       return;
  //     }

  //     // If backend doesn't return expected shape, fallback to mock user:
  //     dispatch(setMockUser({ user: { id: "u_mock_registered", name: data.name, displayName: data.name } }));
  //     navigate("/");
  //   } catch (err) {
  //     console.error("Register error:", err);
  //     // If backend isn't available or returns error, fallback to mock user for UI work:
  //     if (!err?.response) {
  //       // Network error — fallback
  //       dispatch(setMockUser({ user: { id: "u_mock_registered", name: data.name, displayName: data.name } }));
  //       navigate("/");
  //     } else {
  //       // show server error
  //       const msg = err.response?.data?.message || err.message || "Registration failed";
  //       setError("root", { type: "server", message: msg });
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const handleGoogle = async () => {
  //   setLoading(true);
  //   try {
  //     const result = await signInWithGooglePopup();
  //     // TODO: exchange Firebase idToken with backend to create a session:
  //     // const idToken = await result.user.getIdToken();
  //     // await axios.post('/api/auth/firebase', { idToken }) -> { user, token }
  //     // dispatch(setCredentials(...))
  //     //
  //     // For UI-first work we'll create mock user from Firebase user info:
  //     const u = result.user;
  //     dispatch(setMockUser({ user: { id: u.uid, name: u.displayName || u.email, displayName: u.displayName || u.email } }));
  //     navigate("/");
  //   } catch (err) {
  //     console.error("Google sign up error", err);
  //     setError("root", { type: "server", message: err?.message || "Google sign-up failed" });
  //   } finally {
  //     setLoading(false);
  //   }
  // };
// inside RegisterPage.jsx

const onSubmit = async (data) => {
  setLoading(true);
  try {
    await dispatch(firebaseRegister({ name: data.name, email: data.email, password: data.password })).unwrap();
    navigate("/");
  } catch (err) {
    setError("root", { type: "server", message: err || "Registration failed" });
  } finally {
    setLoading(false);
  }
};

const handleGoogle = async () => {
  setLoading(true);
  try {
    await dispatch(firebaseGoogleSignIn()).unwrap();
    navigate("/");
  } catch (err) {
    setError("root", { type: "server", message: err || "Google sign-up failed" });
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
      <div className="w-full max-w-6xl mx-auto rounded-lg shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* Left: form */}
        <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.4 }} className="p-8 lg:p-12 bg-white dark:bg-slate-800">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create your account</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Sign up to place bids, list items and manage sales.</p>
            </div>

            {/* <button onClick={toggleTheme} aria-label="Toggle theme" className="inline-flex items-center gap-2 p-2 rounded border border-slate-200 dark:border-slate-700">
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              <span className="text-xs">{theme === "dark" ? "Light" : "Dark"}</span>
            </button> */}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              {errors.root?.message && <div className="text-sm text-rose-600 bg-rose-50 dark:bg-rose-900/30 px-3 py-2 rounded">{errors.root.message}</div>}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Full name</label>
              <div className="relative">
                <input {...register("name", { required: "Name required" })} className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-900" placeholder="Your full name" />
              </div>
              {errors.name && <div className="text-xs text-rose-600">{errors.name.message}</div>}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Email</label>
              <div className="relative">
                <input {...register("email", { required: "Email required" })} type="email" className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-900" placeholder="you@example.com" />
                <div className="absolute right-3 top-2 text-slate-400"><Mail size={16} /></div>
              </div>
              {errors.email && <div className="text-xs text-rose-600">{errors.email.message}</div>}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Password</label>
              <div className="relative">
                <input {...register("password", { required: "Password required", minLength: { value: 6, message: "Min 6 characters" } })} type={showPwd ? "text" : "password"} className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-900" placeholder="Choose a strong password" />
                <button type="button" onClick={() => setShowPwd((s) => !s)} className="absolute right-3 top-2">{showPwd ? <EyeOff size={16} /> : <Eye size={16} />}</button>
              </div>
              {errors.password && <div className="text-xs text-rose-600">{errors.password.message}</div>}
            </div>

            <div className="text-sm text-slate-500">
              By creating an account you agree to our <Link to="/terms" className="underline">terms</Link>.
            </div>

            <div>
              <button type="submit" disabled={loading} className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-indigo-600 text-white font-medium hover:bg-indigo-700">
                Create account <ArrowRight size={16} />
              </button>
            </div>
          </form>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
            <div className="text-xs text-slate-400">or sign up with</div>
            <div className="flex-1 h-px bg-slate-200 dark:bg-slate-800" />
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button onClick={handleGoogle} className="inline-flex items-center gap-3 justify-center rounded border border-slate-200 dark:border-slate-700 px-3 py-2">
              {/* <Google size={18} /> */}
              <span className="text-sm">Google</span>
            </button>

            <Link to="/login" className="inline-flex items-center gap-2 justify-center rounded border border-slate-200 dark:border-slate-700 px-3 py-2">
              <span className="text-sm">Already have an account? Log in</span>
            </Link>
          </div>
        </motion.div>

        {/* Right: illustration */}
        <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.4 }} className="hidden lg:flex items-center justify-center bg-gradient-to-br from-[#072C49] to-[#50A4B6] p-8">
          <div className="max-w-md text-center text-white">
            <img src="https://i.ibb.co/xtbdG3Tq/unnamed.jpg" alt="signup illustration" className="w-full h-64 object-cover rounded shadow-lg mb-6" />
            <h2 className="text-2xl font-bold">Join Auctionly</h2>
            <p className="mt-3 text-sm">Create listings, bid in live auctions, and connect with trusted sellers.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
