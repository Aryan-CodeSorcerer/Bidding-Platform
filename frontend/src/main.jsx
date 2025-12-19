// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import store from "./app/store";
import "./index.css"; 
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

const container = document.getElementById("root");
const root = createRoot(container);
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);



root.render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter >
      <Elements stripe={stripePromise}>

        <App />
      </Elements>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
