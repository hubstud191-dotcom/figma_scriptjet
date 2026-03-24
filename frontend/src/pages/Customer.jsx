import { useEffect, useState } from "react";
import axios from "../api/axios";
import Sidebar from "../components/SideBar.jsx";
import Topbar from "../components/TopBar.jsx";
import AddCustomerModal from "../components/AddCustomerModal";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Customers() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();

  const fetchCustomers = async () => {
    try {
      const res = await API.get("/customers");

      setCustomers(res.data);
      setLoading(false);
    } catch (err) {
      console.log(err.response?.data);
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchCustomers();
  }, []);

  if (loading) {
    return <div className="p-10 text-lg">Loading customers...</div>;
  }

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <div className="p-8">
         

          <div className="grid grid-cols-3 gap-6 mb-8">
            <Card title="All Customers" value={customers.length} />

            <Card
              title="Active"
              value={customers.filter((c) => c.status === "Active").length}
            />

            <Card
              title="Inactive"
              value={customers.filter((c) => c.status === "Inactive").length}
            />
          </div>

          <div className="flex justify-end mb-6">
            <button
              onClick={() => setShowModal(true)}
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg"
            >
              + Add New Customer
            </button>
          </div>

          

          <div className="bg-white rounded-xl shadow">
            <table className="w-full text-sm">
              <thead className="border-b text-gray-500">
                <tr>
                  <th className="text-left p-4">Customer</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Orders</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {customers.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center p-6">
                      No customers found
                    </td>
                  </tr>
                ) : (
                  customers.map((c) => (
                    <tr
                      key={c._id}
                      className="border-b hover:bg-gray-50 cursor-pointer"
                      onClick={() => navigate(`/customers/${c._id}`)}
                    >
                      <td className="p-4 font-medium">{c.name}</td>

                      <td>{c.email}</td>

                      <td>{c.phone}</td>

                      <td>{c.orders || 0}</td>

                      <td>₹{c.totalAmount || 0}</td>

                      <td>
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <AddCustomerModal
          close={() => setShowModal(false)}
          refresh={fetchCustomers}
        />
      )}
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <p className="text-gray-500">{title}</p>

      <h2 className="text-2xl font-semibold mt-2">{value}</h2>
    </div>
  );
}
