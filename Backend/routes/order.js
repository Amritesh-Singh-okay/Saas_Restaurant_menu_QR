import express from "express";
import Order from "../models/Order.js";
import MenuItem from "../models/menuItem.js";

const router = express.Router();

router.post("/orders", async (req, res) => {
  try {
    const { menuId, customerName, items, totalPrice } = req.body;

    // find menu item to get restaurantId
    const menu = await MenuItem.findById(menuId);

    if (!menu) {
      return res.status(404).json({ message: "Menu item not found" });
    }

    const restaurantId = menu.restaurantId;

    // get last order number
    const lastOrder = await Order
      .findOne({ restaurantId })
      .sort({ orderNumber: -1 });

    const nextOrderNumber = lastOrder ? lastOrder.orderNumber + 1 : 1;

    const order = new Order({
      restaurantId,
      customerName,
      orderNumber: nextOrderNumber,
      items,
      totalPrice
    });

    await order.save();

    const io = req.app.get("socketio")
    const room = "restaurant_"+restaurantId
    io.to(room).emit("new_order", order)

    res.status(201).json({
      message: "Order placed successfully",
      orderNumber: nextOrderNumber
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/orders/:restaurantId", async (req, res) => {
  try {
    const { restaurantId } = req.params;

    const orders = await Order
      .find({ restaurantId })
      .sort({ createdAt: -1 });

    res.status(200).json(orders);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

router.patch("/orders/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(order);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});



export default router;