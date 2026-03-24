import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    email: { type: String },

    phone: { type: String, required: true },

    address: {
      street: String,
      city: String,
      country: String,
      state: String,
    },

    status: {
      type: String,
      default: "Active",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Customer", customerSchema);
