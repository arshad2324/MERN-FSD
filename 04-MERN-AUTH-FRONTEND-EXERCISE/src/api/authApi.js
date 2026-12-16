
import axiosClient from "./axiosClient";

export const registerRequest = (payload) =>
  axiosClient.post("/auth/register", payload);

export const loginRequest = (payload) =>
  axiosClient.post("/auth/login", payload);

export const currentUserRequest = () =>
  axiosClient.get("/auth/me");

export const logoutRequest = () =>
  axiosClient.post("/auth/logout");
