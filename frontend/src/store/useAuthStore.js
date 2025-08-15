// src/store/useAuthStore.js

import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";

const BASE_URL =import.meta.env.MODE ==="development" ? "http://localhost:5001" : "/"

export const useAuthStore = create((set, get) => ({
  authUser: null,
  isCheckKingAuth: true,
  isSignUp: false,
  isLoginIng: false,
  isUpdatingProfile: false,
  isCheckKingAuth: true,
  onLineUsers:[],
  socket: null ,

  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check");
      set({ authUser: res.data });
      get().connectSocket();
    } catch (error) {
      if (error.response?.status === 401) {
        // المستخدم مش مسجل دخول → حالة طبيعية
        set({ authUser: null });
      } else {
        console.error("Error in checkAuth:", error);
      }
    } finally {
      set({ isCheckKingAuth: false });
    }
  },

  signup: async (data, navigate) => {
    set({ isSignUp: true });
    try {
      const res = await axiosInstance.post("/auth/signup", data); 
      set({ authUser: res.data });
      toast.success("Account created successfully");
      navigate("/homepage");
      get().connectSocket();
      return true;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Signup failed");
      return false;
    } finally {
      set({ isSignUp: false });
    }
  },

  login: async (data) => {
    set({ isLoginIng: true });
    try {
      const res = await axiosInstance.post("/auth/login", data);
      set({ authUser: res.data });
      toast.success("Logged in successfully");
      get().connectSocket();
      return true;
    } catch (error) {
      toast.error(error?.response?.data?.message || "Login failed");
      return false;
    } finally {
      set({ isLoginIng: false });
    }
  },

  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout");
      set({ authUser: null });
      toast.success("Logged out successfully");
      get().disconnectSocket()
    } catch (error) {
      toast.error(error?.response?.data?.message || "Logout failed");
    }
  },



updateProfile: async (data) => {
  set({ isUpdatingProfile: true });
  try {
    const res = await axiosInstance.put("/auth/update-profile", data);
    set({ authUser: res.data });
    toast.success("profile updated successfully");
  } catch (error) {
    console.log("error in update profile:", error);
    toast.error(error.response.data.message);
  } finally {
    set({ isUpdatingProfile: false });
  }
},

connectSocket: async()=>{
  const {authUser} = get()
  if(!authUser || get().socket?.connected) return;

  const socket = io(BASE_URL, {
    query: {
      userId: authUser._id
    }
  });
  socket.connect()
  set({socket: socket});
  socket.on("getOnlineUsers", (userIds)=>{
    set({onLineUsers: userIds})
  })
},
disconnectSocket: async()=>{
  if(get().socket?.connected) get().socket.disconnect()
},


}));

export default useAuthStore;
