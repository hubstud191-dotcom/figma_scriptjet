import { useEffect, useState } from "react";
import API from "../api/axios";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState({
    orders: 0,
    customers: 0,
    products: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const orders = await API.get("/orders");
      const customers = await API.get("/customers");
      const products = await API.get("/products");

      setStats({
        orders: orders.data.length,
        customers: customers.data.length,
        products: products.data.length,
      });
    } catch (err) {
      console.log(err);
    }
  };

  const salesData = [
    { day: "Mon", sales: 1200 },
    { day: "Tue", sales: 900 },
    { day: "Wed", sales: 1600 },
    { day: "Thu", sales: 800 },
    { day: "Fri", sales: 2000 },
  ];

  const orderData = [
    { name: "Completed", value: 60 },
    { name: "Pending", value: 25 },
    { name: "Cancelled", value: 15 },
  ];

  const revenueData = [
    { month: "Jan", revenue: 4000 },
    { month: "Feb", revenue: 3000 },
    { month: "Mar", revenue: 5000 },
    { month: "Apr", revenue: 4500 },
    { month: "May", revenue: 6000 },
  ];

  const COLORS = ["#6366f1", "#10b981", "#ef4444"];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-8 text-gray-700">Dashboard</h2>

      

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Orders</p>
          <h3 className="text-3xl font-bold">{stats.orders}</h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Customers</p>
          <h3 className="text-3xl font-bold">{stats.customers}</h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <p className="text-gray-500">Products</p>
          <h3 className="text-3xl font-bold">{stats.products}</h3>
        </div>
      </div>

      

      <div className="grid md:grid-cols-2 gap-6">
       

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-semibold mb-4">Weekly Sales</h3>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="day" />

              <YAxis />

              <Tooltip />

              <Bar dataKey="sales" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="font-semibold mb-4">Order Status</h3>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={orderData}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {orderData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      

      <div className="bg-white p-6 rounded-xl shadow mt-8">
        <h3 className="font-semibold mb-4">Revenue Growth</h3>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#6366f1"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
