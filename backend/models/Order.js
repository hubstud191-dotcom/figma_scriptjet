import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
  },
  name: String,
  price: Number,
  quantity: Number,
});

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    customerName: String,
    customerEmail: String,
    customerPhone: String,

    paymentType: {
      type: String,
      enum: ["Cash", "Card", "Transfer"],
      default: "Cash",
    },

    orderType: {
      type: String,
      enum: ["Home Delivery", "Pick Up"],
      default: "Home Delivery",
    },

    status: {
      type: String,
      enum: ["Pending", "In-Progress", "Completed", "Cancelled"],
      default: "Pending",
    },

    items: [orderItemSchema],

    totalAmount: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Order", orderSchema);
