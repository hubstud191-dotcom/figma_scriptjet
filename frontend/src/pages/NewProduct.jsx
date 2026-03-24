import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function NewProduct() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    await API.post("/products", form);

    navigate("/inventory");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Add Product</h2>

      <form onSubmit={submit} className="space-y-4">
        <input
          name="name"
          placeholder="Product name"
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          name="category"
          placeholder="Category"
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          name="price"
          placeholder="Price"
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          name="quantity"
          placeholder="Stock"
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <button className="bg-indigo-600 text-white px-6 py-2 rounded">
          Save Product
        </button>
      </form>
    </div>
  );
}
