import express from "express";
import CartModel from "../models/cart.js";
import OrderModel from "../models/order.js";

const router = express.Router();


// =======================
// GET CART
// =======================
router.get("/getCart/:userId", async (req, res) => {

  try {

    const items = await CartModel.find({
      userId: req.params.userId
    });

    res.status(200).json(items);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// =======================
// ADD TO CART
// =======================
router.post("/addToCart", async (req, res) => {

  try {

    const { userId, productId, name, price } = req.body;

    const existing = await CartModel.findOne({
      userId,
      productId
    });

    if (existing) {

      existing.quantity += 1;

      await existing.save();

      return res.json(existing);

    }

    const cartItem = new CartModel({
      userId,
      productId,
      name,
      price,
      quantity: 1
    });

    await cartItem.save();

    res.json(cartItem);

  } catch (error) {

    res.status(500).json({
      message: "server error"
    });

  }

});


// =======================
// DECREASE / REMOVE ITEM
// =======================
router.put("/decrease", async (req, res) => {

  try {

    const { userId, productId } = req.body;

    const item = await CartModel.findOne({
      userId,
      productId
    });

    if (!item) {

      return res.status(404).json({
        message: "Item not found"
      });

    }

    if (item.quantity > 1) {

      item.quantity -= 1;

      await item.save();

    } else {

      await CartModel.deleteOne({
        _id: item._id
      });

    }

    const updated = await CartModel.find({
      userId
    });

    res.json(updated);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// =======================
// CHECKOUT (ORDER)
// =======================
router.post("/checkout/:userId", async (req, res) => {

  try {

    const userId = req.params.userId;

    const { location } = req.body;

    const cartItems = await CartModel.find({
      userId
    });

    if (cartItems.length === 0) {

      return res.status(400).json({
        message: "Cart is empty"
      });

    }

    const totalAmount = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = new OrderModel({

      userId,
      items: cartItems,
      totalAmount,
      location

    });

    await order.save();

    await CartModel.deleteMany({
      userId
    });

    res.status(200).json({
      message: "Order placed successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// =======================
// CLEAR CART (optional)
// =======================
router.delete("/clear/:userId", async (req, res) => {

  try {

    await CartModel.deleteMany({
      userId: req.params.userId
    });

    res.json({
      message: "Cart cleared"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


export default router;