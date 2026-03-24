import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Settings() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "",
    state: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/auth/profile");

      setForm(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const updateProfile = async () => {
    try {
      await API.put("/auth/profile", form);

      alert("Profile Updated Successfully");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-6">Account Settings</h2>

      <div className="bg-white p-8 rounded-xl shadow grid grid-cols-2 gap-10">
        <div className="space-y-4">
          <input
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            placeholder="First Name"
            className="border p-3 rounded w-full"
          />

          <input
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            placeholder="Last Name"
            className="border p-3 rounded w-full"
          />

          <input
            name="email"
            value={form.email}
            disabled
            className="border p-3 rounded w-full bg-gray-100"
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="border p-3 rounded w-full"
          />

          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            className="border p-3 rounded w-full"
          />

          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="City"
            className="border p-3 rounded w-full"
          />

          <input
            name="country"
            value={form.country}
            onChange={handleChange}
            placeholder="Country"
            className="border p-3 rounded w-full"
          />

          <input
            name="state"
            value={form.state}
            onChange={handleChange}
            placeholder="State"
            className="border p-3 rounded w-full"
          />

          <button
            onClick={updateProfile}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg mt-4"
          >
            Update
          </button>
        </div>

        <div className="flex justify-center items-start">
          <img
            src="https://i.pravatar.cc/200"
            className="w-40 h-40 rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}
