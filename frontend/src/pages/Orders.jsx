import { useEffect, useState } from "react";
import axios from "../api/axios";
import Sidebar from "../components/SideBar.jsx";
import Topbar from "../components/TopBar.jsx";
import SummaryCards from "../components/SummaryCards";
import CreateOrderModal from "../components/CreateModal.jsx";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("/orders", {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });

      setOrders(data.orders);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="flex bg-[#f4f6fb] min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <div className="p-6">
         
          <SummaryCards orders={orders} />

         
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setShowModal(true)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
            >
              + Create New Order
            </button>
          </div>

         
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold mb-4">Customer Orders</h2>

            <table className="w-full text-sm">
              <thead className="text-gray-500 border-b">
                <tr>
                  <th className="text-left py-2">Customer</th>
                  <th className="text-left py-2">Email</th>
                  <th className="text-left py-2">Phone</th>
                  <th className="text-left py-2">Status</th>
                  <th className="text-left py-2">Total</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} className="border-b">
                    <td className="py-3">{order.customerName}</td>
                    <td>{order.customerEmail}</td>
                    <td>{order.customerPhone}</td>
                    <td>
                      <span className="px-3 py-1 rounded-full text-xs bg-gray-100">
                        {order.status}
                      </span>
                    </td>
                    <td>₹{order.totalAmount}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {orders.length === 0 && (
              <p className="text-center text-gray-400 py-10">No Orders Yet</p>
            )}
          </div>

         
          {showModal && (
            <CreateOrderModal
              closeModal={() => setShowModal(false)}
              refreshOrders={fetchOrders}
            />
          )}
        </div>
      </div>
    </div>
  );
}
