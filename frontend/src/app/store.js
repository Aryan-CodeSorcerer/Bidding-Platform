
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
// import auctionsReducer from "../features/auctions/auctionSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    // auctions: auctionsReducer,
  },
  
});

export default store;
