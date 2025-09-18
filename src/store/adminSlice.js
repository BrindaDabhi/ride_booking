import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchUsers, fetchDrivers, fetchRides } from "../api/adminApi";

export const getUsers = createAsyncThunk("admin/getUsers", async () => {
  const { data } = await fetchUsers();
  return data.users;
});

export const getDrivers = createAsyncThunk("admin/getDrivers", async () => {
  const { data } = await fetchDrivers();
  return data.drivers;
});

export const getRides = createAsyncThunk("admin/getRides", async (filters) => {
  const { data } = await fetchRides(filters);
  return data.rides;
});

const adminSlice = createSlice({
  name: "admin",
  initialState: {
    users: [],
    drivers: [],
    rides: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(getDrivers.fulfilled, (state, action) => {
        state.drivers = action.payload;
      })
      .addCase(getRides.fulfilled, (state, action) => {
        state.rides = action.payload;
      });
  },
});

export default adminSlice.reducer;
