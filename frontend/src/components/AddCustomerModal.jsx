import { useState } from "react";
import axios from "../api/axios";

export default function AddCustomerModal({ close, refresh }) {
  const user = JSON.parse(localStorage.getItem("user"));

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const submit = async () => {
    await axios.post("/customers", form, {
      headers: { Authorization: `Bearer ${user.token}` },
    });

    refresh();

    close();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-xl w-96">
        <h2 className="text-lg font-semibold mb-4">Add New Customer</h2>

        <input
          placeholder="Customer Name"
          className="w-full p-2 bg-gray-100 rounded mb-3"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Customer Email"
          className="w-full p-2 bg-gray-100 rounded mb-3"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          placeholder="Phone"
          className="w-full p-2 bg-gray-100 rounded mb-4"
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <div className="flex justify-end gap-3">
          <button onClick={close} className="border px-4 py-2 rounded">
            Cancel
          </button>

          <button
            onClick={submit}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
