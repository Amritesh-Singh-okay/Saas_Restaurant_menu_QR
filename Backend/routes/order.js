import express from "express";
import Order from "../models/Order.js";
import MenuItem from "../models/menuItem.js";

const router = express.Router();

router.post("/orders", async (req, res) => {
  try {
    const { customerName, items } = req.body;

    if(!items || items.length===0){
      return res.status(400).json({ message: "Cart is empty" })
    }

    const menuIds = items.map(item=>item.menuId)

    const menuItems = await MenuItem.find({_id:{$in:menuIds}}) 

    if (menuItems.length === 0) {
      return res.status(404).json({ message: "Menu items not found" });
    }

    const restaurantId = menuItems[0].restaurantId

    let totalPrice = 0

    const orderItems = items.map(cartItem=>{
      const menu = menuItems.find( m => m._id.toString() === cartItem.menuId)

      if (!menu) {
        throw new Error("Menu item not found");
      }

      const itemTotal = menu.price*cartItem.quantity
      totalPrice+=itemTotal

      return {
        menuItemId:menu._id,
        name: menu.name,
        price: menu.price,
        quantity: cartItem.quantity
      }
    })
    // get last order number
    const lastOrder = await Order
      .findOne({ restaurantId })
      .sort({ orderNumber: -1 });

    const nextOrderNumber = lastOrder ? lastOrder.orderNumber + 1 : 1;

    const order = new Order({
      restaurantId,
      customerName: customerName?.trim() || "Guest",
      orderNumber: nextOrderNumber,
      items:orderItems,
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
    console.error("[POST /api/orders]", error.message);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/orders/:restaurantId", async (req, res) => {
  try {
    const { restaurantId } = req.params;

    const orders = await Order
      .find({ 
        restaurantId,
        status: { $ne: "completed" }
      })
      .sort({ createdAt: -1 });

    res.status(200).json(orders);

  } catch (error) {
    console.error("[GET /api/orders]", error.message);
    res.status(500).json({ message: "Server error" });
  }
});

router.patch("/orders/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { returnDocument: 'after' }
    );

    res.json(order);

  } catch (error) {
    console.error("[PATCH /api/orders]", error.message);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;