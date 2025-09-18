import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:3001/api/admin" });

export const fetchUsers = () => API.get("/users");
export const fetchDrivers = () => API.get("/drivers");
export const approveDriver = (id) => API.put(`/driver/${id}/approve`);
export const blockDriver = (id) => API.put(`/driver/${id}/block`);
export const fetchRides = (params) => API.get("/rides", { params });
