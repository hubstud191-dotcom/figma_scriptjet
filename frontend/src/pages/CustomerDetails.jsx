import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../api/axios";

export default function CustomerDetails() {
  const { id } = useParams();

  const user = JSON.parse(localStorage.getItem("user"));

  const [customer, setCustomer] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const res = await axios.get(`/customers/${id}`, {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        });

        setCustomer(res.data.customer);
        setOrders(res.data.orders);
      } catch (err) {
        console.log("Customer fetch error:", err);
      }

      setLoading(false);
    };

    if (id) fetchCustomer();
  }, [id]);

  if (loading) {
    return <div className="p-10 text-lg">Loading...</div>;
  }

  if (!customer) {
    return <div className="p-10">Customer not found</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-xl font-semibold mb-6">{customer.name}</h1>

      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="font-semibold mb-4">Customer Orders</h2>

        {orders.length === 0 && <p>No orders found</p>}

        {orders.map((o) => (
          <div key={o._id} className="border-b py-3 flex justify-between">
            <span>{o.status}</span>

            <span>₹{o.totalAmount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
