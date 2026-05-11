import express from "express";
import ProductModel from "../models/product.js";

const router = express.Router();


// =========================
// GET ALL PRODUCTS
// =========================
router.get("/getAllProducts", async (req, res) => {

  try {

    const products = await ProductModel.find();

    res.status(200).json(products);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// =========================
// CREATE PRODUCT
// =========================
router.post("/create", async (req, res) => {

  try {

    const product = new ProductModel(req.body);

    await product.save();

    res.status(201).json({
      message: "Product added successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// =========================
// UPDATE PRODUCT
// =========================
router.put("/update/:id", async (req, res) => {

  try {

    await ProductModel.findOneAndUpdate(
      {
        product_id: req.params.id
      },
      req.body
    );

    res.status(200).json({
      message: "Product updated successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// =========================
// DELETE PRODUCT
// =========================
router.delete("/delete/:id", async (req, res) => {

  try {

    await ProductModel.findOneAndDelete({
      product_id: req.params.id
    });

    res.status(200).json({
      message: "Product deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// =========================
// SEARCH PRODUCT
// =========================
router.get("/search", async (req, res) => {

  try {

    const q = req.query.q;

    const products = await ProductModel.find({
      name: {
        $regex: q,
        $options: "i"
      }
    });

    res.status(200).json(products);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


export default router;