// src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import AuctionsListPage from "./pages/AuctionsListPage";
import AuctionDetailPage from "./pages/AuctionDetailPage";
import Layout from "./components/Layout";
import CreateAuctionPage from "./pages/CreateAuctionPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import NotFoundPage from "./components/NotFoundPage";
import MyAuctionsPage from "./components/MyAuctionPage";
import CheckoutPage from "./pages/CheckoutPage";
import PaymentPage from "./pages/PaymentPage";
import Success from "./components/Success";
import Cancel from "./components/Cancel";
import CheckoutForm from "./components/CheckoutForm";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auctions" element={<AuctionsListPage />} />
        <Route path="/create" element={<CreateAuctionPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/my-auctions" element={<MyAuctionsPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/pay" element={<PaymentPage />} />
        <Route path="/success" element={<Success />} />
        <Route path="/cancel" element={<Cancel />} />
        <Route path="/stripe" element={<CheckoutForm />} />
        

        <Route path="/auctions/:id" element={<AuctionDetailPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
