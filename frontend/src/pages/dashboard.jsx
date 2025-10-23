import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link to="/orders" className="p-4 bg-blue-100 rounded shadow hover:bg-blue-200">Orders</Link>
        <Link to="/menu" className="p-4 bg-green-100 rounded shadow hover:bg-green-200">Menu</Link>
        <Link to="/inventory" className="p-4 bg-yellow-100 rounded shadow hover:bg-yellow-200">Inventory</Link>
        <Link to="/outlets" className="p-4 bg-purple-100 rounded shadow hover:bg-purple-200">Outlets</Link>
      </div>
    </div>
  );
}