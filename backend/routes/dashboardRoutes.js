import express from "express";
import {
  createCustomer,
  getCustomers,
  getCustomerById,
} from "../controllers/customerController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getCustomers);

router.post("/", protect, createCustomer);

router.get("/:id", protect, getCustomerById);

export default router;
