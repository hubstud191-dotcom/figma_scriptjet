import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";

export const getDashboardStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const pendingOrders = await Order.countDocuments({ status: "Pending" });
    const completedOrders = await Order.countDocuments({ status: "Completed" });

    const totalProducts = await Product.countDocuments();
    const totalCustomers = await User.countDocuments();

    const totalSalesAgg = await Order.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$totalAmount" },
        },
      },
    ]);

    const totalSales = totalSalesAgg[0]?.total || 0;

    const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(5);

    res.json({
      totalSales,
      totalOrders,
      pendingOrders,
      completedOrders,
      totalProducts,
      totalCustomers,
      recentOrders,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
