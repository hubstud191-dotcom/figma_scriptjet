import { useState, useEffect } from "react";
import axios from "../api/axios";

export default function CreateOrderModal({ closeModal, refreshOrders }) {
  const user = JSON.parse(localStorage.getItem("user"));

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  
  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await axios.get(`/products?keyword=${search}`, {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });
      setProducts(data);
    };

    fetchProducts();
  }, [search]);

  
  const addToCart = (product) => {
    const exist = cart.find((item) => item._id === product._id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, qty) => {
    setCart(
      cart.map((item) => (item._id === id ? { ...item, quantity: qty } : item)),
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item._id !== id));
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const createOrder = async () => {
    await axios.post(
      "/orders",
      {
        customerName: customer.name,
        customerEmail: customer.email,
        customerPhone: customer.phone,
        items: cart.map((item) => ({
          product: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
      },
      {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      },
    );

    refreshOrders();
    closeModal();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white w-[800px] rounded-xl p-6 flex gap-6">
       
        <div className="flex-1 space-y-4">
          <h2 className="text-lg font-semibold">Create New Order</h2>

          <input
            placeholder="Customer Name"
            className="w-full p-2 bg-gray-100 rounded"
            onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
          />

          <input
            placeholder="Customer Email"
            className="w-full p-2 bg-gray-100 rounded"
            onChange={(e) =>
              setCustomer({ ...customer, email: e.target.value })
            }
          />

          <input
            placeholder="Customer Phone"
            className="w-full p-2 bg-gray-100 rounded"
            onChange={(e) =>
              setCustomer({ ...customer, phone: e.target.value })
            }
          />
        </div>

        
        <div className="flex-1">
          <input
            placeholder="Search product..."
            className="w-full p-2 bg-gray-100 rounded mb-3"
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="max-h-40 overflow-y-auto mb-3">
            {products.map((p) => (
              <div
                key={p._id}
                className="flex justify-between items-center border-b py-2"
              >
                <span>{p.name}</span>
                <button
                  onClick={() => addToCart(p)}
                  className="text-indigo-600"
                >
                  Add
                </button>
              </div>
            ))}
          </div>

         
          <div>
            {cart.map((item) => (
              <div
                key={item._id}
                className="flex justify-between items-center mb-2"
              >
                <span>{item.name}</span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeItem(item._id)}
                    className="text-red-500"
                  >
                    x
                  </button>
                </div>
              </div>
            ))}

            <div className="font-semibold mt-3">Total: ₹{total}</div>
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button onClick={closeModal} className="px-4 py-2 border rounded">
              Cancel
            </button>

            <button
              onClick={createOrder}
              className="px-4 py-2 bg-indigo-600 text-white rounded"
            >
              Create Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
