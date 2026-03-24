import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    category: { type: String, required: true },

    shortDescription: String,

    longDescription: String,

    price: { type: Number, required: true },

    costPrice: Number,

    quantity: { type: Number, default: 0 },

    discount: { type: Number, default: 0 },

    expiryDate: Date,

    status: {
      type: String,
      enum: ["published", "unpublished"],
      default: "published",
    },

    image: String,

    images: [String],

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Product", productSchema);
