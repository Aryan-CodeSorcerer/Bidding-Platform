// // src/features/auth/authSlice.js
// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// /**
//  * Async thunks (stubs) - implement real APIs in /src/api/auth.js or /src/api/axios.js
//  */

// // Example: login thunk (POST /api/auth/login)
// export const loginUser = createAsyncThunk(
//   "auth/loginUser",
//   async ({ email, password }, { rejectWithValue }) => {
//     try {
//       const resp = await axios.post("/api/auth/login", { email, password });
//       // assume resp.data = { user, token }
//       return resp.data;
//     } catch (err) {
//       return rejectWithValue(err.response?.data || { message: err.message });
//     }
//   }
// );

// const initialState = {
//   user: null,
//   token: null,
//   status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
//   error: null,
// };

// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     logout(state) {
//       state.user = null;
//       state.token = null;
//       state.status = "idle";
//       state.error = null;
//     },
//     setCredentials(state, action) {
//       state.user = action.payload.user;
//       state.token = action.payload.token;
//     },

//     /**
//      * Mock user for UI-first development.
//      * Header.jsx uses this to let you work without a backend.
//      */
//     setMockUser(state, action) {
//       state.user = action.payload.user;
//       state.token = "mock-token";
//       state.status = "succeeded";
//       state.error = null;
//     },
//   },
//   extraReducers(builder) {
//     builder
//       .addCase(loginUser.pending, (state) => {
//         state.status = "loading";
//         state.error = null;
//       })
//       .addCase(loginUser.fulfilled, (state, action) => {
//         state.status = "succeeded";
//         state.user = action.payload.user;
//         state.token = action.payload.token;
//       })
//       .addCase(loginUser.rejected, (state, action) => {
//         state.status = "failed";
//         state.error = action.payload?.message || "Login failed";
//       });
//   },
// });

// export const { logout, setCredentials, setMockUser } = authSlice.actions;
// export default authSlice.reducer;



// src/features/auth/authSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  auth,
  signInWithEmailPassword,
  createUserWithEmailPassword,
  signInWithGooglePopup,
  signOutUser,
  getIdTokenForUser,
  onAuthStateChangedListener,
} from "../../firebase"; // helpers provided in updated firebase.js

// --- Helpers to persist ---
const LS_KEY = "auctionly_auth";

// Try to load persisted credentials from localStorage
function loadPersisted() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return { user: null, token: null };
    return JSON.parse(raw);
  } catch (e) {
    return { user: null, token: null };
  }
}
function persistState(user, token) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify({ user, token }));
  } catch (e) {}
}
function clearPersist() {
  try {
    localStorage.removeItem(LS_KEY);
  } catch (e) {}
}

// --- Async thunks using Firebase auth ---
export const firebaseLogin = createAsyncThunk(
  "auth/firebaseLogin",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const userCredential = await signInWithEmailPassword(email, password);
      const user = userCredential.user;
      const token = await getIdTokenForUser(user);
      const payloadUser = {
        id: user.uid,
        displayName: user.displayName || user.email.split("@")[0],
        email: user.email,
        photoURL: user.photoURL || null,
      };
      return { user: payloadUser, token };
    } catch (err) {
      return rejectWithValue(err.message || "Login failed");
    }
  }
);

export const firebaseRegister = createAsyncThunk(
  "auth/firebaseRegister",
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const userCredential = await createUserWithEmailPassword(email, password);
      const user = userCredential.user;
      // Optionally update displayName
      if (name) {
        await user.updateProfile?.({ displayName: name }).catch(() => {});
      }
      const token = await getIdTokenForUser(user);
      const payloadUser = {
        id: user.uid,
        displayName: user.displayName || name || user.email.split("@")[0],
        email: user.email,
        photoURL: user.photoURL || null,
      };
      return { user: payloadUser, token };
    } catch (err) {
      return rejectWithValue(err.message || "Register failed");
    }
  }
);

export const firebaseGoogleSignIn = createAsyncThunk(
  "auth/firebaseGoogleSignIn",
  async (_, { rejectWithValue }) => {
    try {
      const result = await signInWithGooglePopup();
      const user = result.user;
      const token = await getIdTokenForUser(user);
      const payloadUser = {
        id: user.uid,
        displayName: user.displayName || user.email.split("@")[0],
        email: user.email,
        photoURL: user.photoURL || null,
      };
      return { user: payloadUser, token };
    } catch (err) {
      return rejectWithValue(err.message || "Google sign-in failed");
    }
  }
);

export const firebaseLogout = createAsyncThunk("auth/firebaseLogout", async () => {
  await signOutUser();
  return {};
});

// --- initial state loaded from localStorage if present ---
const persisted = loadPersisted();

const initialState = {
  user: persisted.user || null,
  token: persisted.token || null,
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Manual mock user (keeps your previous dev flow)
    setMockUser(state, action) {
      state.user = action.payload.user;
      state.token = "mock-token";
      state.status = "succeeded";
      state.error = null;
      persistState(state.user, state.token);
    },
    // set credentials (useful if you get user from external source)
    setCredentials(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.status = "succeeded";
      state.error = null;
      persistState(state.user, state.token);
    },
    // Clear everything (local logout)
    clearAuth(state) {
      state.user = null;
      state.token = null;
      state.status = "idle";
      state.error = null;
      clearPersist();
    },
  },
  extraReducers(builder) {
    builder
      // LOGIN
      .addCase(firebaseLogin.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(firebaseLogin.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
        persistState(state.user, state.token);
      })
      .addCase(firebaseLogin.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error?.message || "Login failed";
      })

      // REGISTER
      .addCase(firebaseRegister.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(firebaseRegister.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
        persistState(state.user, state.token);
      })
      .addCase(firebaseRegister.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error?.message || "Register failed";
      })

      // GOOGLE SIGN IN
      .addCase(firebaseGoogleSignIn.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(firebaseGoogleSignIn.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.user;
        state.token = action.payload.token;
        persistState(state.user, state.token);
      })
      .addCase(firebaseGoogleSignIn.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error?.message || "Google sign-in failed";
      })

      // LOGOUT
      .addCase(firebaseLogout.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.status = "idle";
        state.error = null;
        clearPersist();
      });
  },
});

export const { setMockUser, setCredentials, clearAuth } = authSlice.actions;
export default authSlice.reducer;
