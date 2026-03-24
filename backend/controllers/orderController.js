import Order from "../models/Order.js";

export const createOrder = async (req, res) => {
  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      paymentType,
      orderType,
      items,
    } = req.body;

    const totalAmount = items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );

    const order = await Order.create({
      user: req.user._id,
      customerName,
      customerEmail,
      customerPhone,
      paymentType,
      orderType,
      items,
      totalAmount,
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getOrders = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    const keyword = req.query.keyword
      ? { customerName: { $regex: req.query.keyword, $options: "i" } }
      : {};

    const statusFilter = req.query.status ? { status: req.query.status } : {};

    const orders = await Order.find({
      user: req.user._id,
      ...keyword,
      ...statusFilter,
    })
      .populate("items.product")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const count = await Order.countDocuments({
      user: req.user._id,
      ...keyword,
      ...statusFilter,
    });

    res.json({
      orders,
      page,
      pages: Math.ceil(count / limit),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSingleOrder = async (req, res) => {
  const order = await Order.findById(req.params.id).populate("items.product");

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  res.json(order);
};

export const updateOrderStatus = async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  order.status = req.body.status || order.status;

  const updated = await order.save();

  res.json(updated);
};
