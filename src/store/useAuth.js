import { create } from "zustand";

export const useAuth = create((set) => ({
  // ✅ Load user from localStorage on startup
  user: JSON.parse(localStorage.getItem("user")) || null,
  

  // ✅ Login → store in localStorage
  login: (role, username) => {
    const userData = { role, username };

    localStorage.setItem("user", JSON.stringify(userData));

    set({ user: userData });
  },

  // ✅ Logout → clear localStorage
  logout: () => {
    localStorage.removeItem("user");
    set({ user: null });
  },
}));
