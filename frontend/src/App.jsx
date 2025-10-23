import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Menu from "./pages/Menu";
import Inventory from "./pages/Inventory";
import Outlets from "./pages/Outlets";

function App() {
  const token = localStorage.getItem("token");

  if (!token) return <Login />;

  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/inventory" element={<Inventory />} />
      <Route path="/outlets" element={<Outlets />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;