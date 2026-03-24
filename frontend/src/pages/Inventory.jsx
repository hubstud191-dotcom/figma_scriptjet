import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

export default function Inventory() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  if (loading) return <p className="p-6">Loading...</p>;

  const totalProducts = products.length;
  const activeProducts = products.filter(
    (p) => p.status === "published",
  ).length;
  const lowStock = products.filter((p) => p.quantity < 5).length;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
     

      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-gray-700">Inventory</h2>

        <Link
          to="/inventory/new"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg shadow"
        >
          + Add New Product
        </Link>
      </div>

      

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white p-6 rounded-xl shadow">
          <p className="text-sm opacity-80">All Products</p>
          <h3 className="text-3xl font-bold">{totalProducts}</h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border">
          <p className="text-gray-500 text-sm">Active Products</p>
          <h3 className="text-3xl font-bold text-gray-700">{activeProducts}</h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow border">
          <p className="text-red-500 text-sm">Low Stock Alert</p>
          <h3 className="text-3xl font-bold text-gray-700">{lowStock}</h3>
        </div>
      </div>

      

      <div className="bg-white rounded-xl shadow border">
       

        <div className="flex justify-between items-center p-4 border-b">
          <h3 className="font-semibold text-gray-700">Inventory Items</h3>

          <input
            placeholder="Search product..."
            className="border px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

      

        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-4 text-left">Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr
                key={product._id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="p-4 flex items-center gap-3">
                  <img
                    src={product.image || "https://via.placeholder.com/40"}
                    className="w-10 h-10 rounded-lg"
                  />

                  <span className="font-medium text-gray-700">
                    {product.name}
                  </span>
                </td>

                <td className="text-center">{product.category}</td>

                <td className="text-center font-semibold">₹{product.price}</td>

                <td className="text-center">
                  {product.quantity === 0 ? (
                    <span className="text-red-500 font-semibold">
                      Out of Stock
                    </span>
                  ) : (
                    product.quantity
                  )}
                </td>

                <td className="text-center">
                  <span
                    className={`px-3 py-1 text-xs rounded-full ${
                      product.status === "published"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-orange-100 text-orange-600"
                    }`}
                  >
                    {product.status}
                  </span>
                </td>

                <td className="text-center">
                  <Link
                    to={`/inventory/${product._id}`}
                    className="text-indigo-600 hover:underline"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
