import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  Image as ImageIcon,
  Mail,
  Truck,
  Ship,
  Plane,
} from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router-dom";

// CheckoutPage.jsx - single-file React component using Tailwind + Framer Motion
// Default export at bottom

const DeliveryOption = ({ id, label, Icon, checked, onChange }) => (
  <label
    htmlFor={id}
    className={`flex items-center gap-3 rounded-md border px-4 py-3 cursor-pointer transition-shadow ${
      checked ? "border-blue-500 bg-slate-900" : "border-slate-700 bg-slate-800"
    }`}
  >
    <input
      id={id}
      type="radio"
      name="delivery"
      className="hidden"
      checked={checked}
      onChange={onChange}
    />

    {/* Icon */}
    <Icon size={18} />

    {/* Label */}
    <span>{label}</span>
  </label>
);


export default function CheckoutPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    pin: "",
    country: "IN",
    delivery: "ship",
  });

  const set = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));
  const navigate = useNavigate();
  const goToPayment = () => navigate("/pay");

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-2"
        >
          <div className="rounded-2xl border border-slate-700 bg-slate-800/60 p-8 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold">Contact Information</h2>
              {/* <a href="#" className="text-sm text-slate-400 hover:underline flex items-center gap-2">
                <ChevronLeft size={16} /> Return to bid
              </a> */}
              <Link to={"/auctions"} className="text-sm text-slate-400 hover:underline flex items-center gap-2">
                <ChevronLeft size={16} /> Return to bid
              </Link>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-slate-300">First Name*</label>
                  <input
                    value={form.firstName}
                    onChange={set("firstName")}
                    placeholder="Aryan"
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-gray-100 placeholder:text-slate-500"
                  />
                </div>
                <div>
                  <label className="text-sm text-slate-300">Last Name*</label>
                  <input
                    value={form.lastName}
                    onChange={set("lastName")}
                    placeholder="Raj"
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-gray-100 placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-slate-300">Email*</label>
                  <div className="mt-2 relative">
                    <input
                      value={form.email}
                      onChange={set("email")}
                      placeholder="name@mail.com"
                      className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 pr-12 text-gray-100 placeholder:text-slate-500"
                    />
                    <div className="absolute right-3 top-3 text-slate-400">
                      <Mail size={16} />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-slate-300">Phone*</label>
                  <input
                    value={form.phone}
                    onChange={set("phone")}
                    placeholder="+1234567890"
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-gray-100 placeholder:text-slate-500"
                  />
                </div>
              </div>

              <h3 className="text-xl font-semibold mt-4">Shipping Address</h3>

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-slate-300">Address - 1*</label>
                  <input
                    value={form.address1}
                    onChange={set("address1")}
                    placeholder="Floor, Street, Suite, etc."
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-gray-100 placeholder:text-slate-500"
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div className="lg:col-span-2">
                    <label className="text-sm text-slate-300">Address - 2</label>
                    <input
                      value={form.address2}
                      onChange={set("address2")}
                      placeholder="Floor, Street, Suite, etc."
                      className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-gray-100 placeholder:text-slate-500"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-slate-300">Pin Code*</label>
                    <input
                      value={form.pin}
                      onChange={set("pin")}
                      placeholder="Pin Code"
                      className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-gray-100 placeholder:text-slate-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm text-slate-300">City*</label>
                    <select
                      value={form.city}
                      onChange={set("city")}
                      className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-gray-100"
                    >
                      <option>Jaipur</option>
                      <option>Kota</option>
                      <option>Ajmer</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-slate-300">State*</label>
                    <select
                      value={form.state}
                      onChange={set("state")}
                      className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-gray-100"
                    >
                      <option>Rajasthan</option>
                      <option>Gujrat</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-slate-300">Country / Region*</label>
                    <select
                      value={form.country}
                      onChange={set("country")}
                      className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-gray-100"
                    >
                      <option>IN</option>
                      <option>United Kingdom</option>
                    </select>
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-semibold mt-6">Delivery Method</h3>

              <div className="mt-4 flex gap-4">
                <motion.button
                  onClick={(e) => {
                    e.preventDefault();
                    setForm((s) => ({ ...s, delivery: "ship" }));
                  }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-3 rounded-lg border px-5 py-3 ${
                    form.delivery === "ship"
                      ? "border-blue-500 bg-slate-900"
                      : "border-slate-700 bg-slate-800"
                  }`}
                >
                  <Ship size={18} />
                  <span>Ship</span>
                </motion.button>

                <motion.button
                  onClick={(e) => {
                    e.preventDefault();
                    setForm((s) => ({ ...s, delivery: "aircraft" }));
                  }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-3 rounded-lg border px-5 py-3 ${
                    form.delivery === "aircraft"
                      ? "border-blue-500 bg-slate-900"
                      : "border-slate-700 bg-slate-800"
                  }`}
                >
                  <Plane size={18} />
                  <span>Aircraft</span>
                </motion.button>

                <motion.button
                  onClick={(e) => {
                    e.preventDefault();
                    setForm((s) => ({ ...s, delivery: "vans" }));
                  }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-3 rounded-lg border px-5 py-3 ${
                    form.delivery === "vans"
                      ? "border-blue-500 bg-slate-900"
                      : "border-slate-700 bg-slate-800"
                  }`}
                >
                  <Truck size={18} />
                  <span>Delivery Vans</span>
                </motion.button>
              </div>
            </form>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-6"
        >
          <div className="rounded-2xl border border-slate-700 bg-slate-800/60 p-5 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-pink-500 to-rose-600 flex-shrink-0 flex items-center justify-center overflow-hidden">
                <ImageIcon size={34} />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold">Vintage Omega :</h4>
                <p className="text-sm text-slate-400">by VintageSeller</p>
              </div>
            </div>

            <div className="mt-4 border-t border-slate-700 pt-4 text-sm text-slate-300">
              <div className="flex justify-between">
                <span>Opening Bid</span>
                <span className="font-semibold">$12.59</span>
              </div>
              <div className="flex justify-between mt-2">
                <span>Bid Amount</span>
                <span className="font-semibold">$12.59</span>
              </div>
              <div className="flex justify-between mt-2">
                <span>Quantity</span>
                <span className="font-semibold">1</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-700 bg-slate-800/60 p-5 shadow-lg">
            <h5 className="font-semibold mb-4">Seller Info</h5>
            <div className="divide-y divide-slate-700 text-sm text-slate-300">
              <div className="py-3 flex justify-between">
                <span>Name</span>
                <span className="text-slate-200">Aryan Raj</span>
              </div>
              <div className="py-3 flex justify-between">
                <span>Country</span>
                <span>India</span>
              </div>
              <div className="py-3 flex justify-between">
                <span>Joining Date</span>
                <span className="text-slate-200">13 Mar, 2023 06:58 UTC</span>
              </div>
              <div className="py-3 flex justify-between">
                <span>Email</span>
                <span className="text-slate-200">system@mail.com</span>
              </div>
              <div className="py-3 flex justify-between">
                <span>Phone Number</span>
                <span className="text-slate-200">+447471666814</span>
              </div>
            </div>

            <button onClick={goToPayment} className="mt-6 w-full rounded-lg border border-indigo-600 text-indigo-500 font-semibold py-3 hover:bg-rose-600/5">
              CONTINUE TO PAYMENT
            </button>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}
