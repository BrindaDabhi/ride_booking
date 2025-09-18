import React from "react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import adminReducer from "./store/adminSlice";
import AdminDashboard from "./pages/AdminDashboard";

const store = configureStore({ reducer: { admin: adminReducer } });

function App() {
  return (
    <Provider store={store}>
      <AdminDashboard />
    </Provider>
  );
}

export default App;
