import Customer from "../models/Customer.js";
import Order from "../models/Order.js";
import mongoose from "mongoose";

export const createCustomer = async (req, res) => {
  const customer = await Customer.create(req.body);

  res.status(201).json(customer);
};

export const getCustomers = async (req, res) => {
  const customers = await Customer.find().sort({ createdAt: -1 });

  const customersWithStats = await Promise.all(
    customers.map(async (c) => {
      const orders = await Order.find({ customerPhone: c.phone });

      const totalOrders = orders.length;

      const totalAmount = orders.reduce((sum, o) => sum + o.totalAmount, 0);

      return {
        ...c._doc,
        orders: totalOrders,
        totalAmount,
      };
    }),
  );

  res.json(customersWithStats);
};
export const getCustomerById = async (req, res) => {
  const customer = await Customer.findById(req.params.id);

  const orders = await Order.find({
    customerPhone: customer.phone,
  });

  res.json({
    customer,
    orders,
  });
};
