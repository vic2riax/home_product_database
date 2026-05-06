// Imports express and the order product model.
const express = require("express");
const router = express.Router();
const orderProductModel = require("../database-functions/orderProductModel");

// Gets all order lines for one order.
router.get("/order/:orderID", async (req, res) => {
  try {
    const result = await orderProductModel.getOrderProducts(req.params.orderID);
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Inserts a new order product record.
router.post("/", async (req, res) => {
  try {
    const { orderID, productID, quantityOrdered, quotedPrice } = req.body;
    const result = await orderProductModel.insertOrderProduct(orderID, productID, quantityOrdered, quotedPrice);
    res.status(201).json({ message: "Order product inserted successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Updates an existing order product record.
router.put("/", async (req, res) => {
  try {
    const { orderID, productID, quantityOrdered, quotedPrice } = req.body;
    const result = await orderProductModel.updateOrderProduct(orderID, productID, quantityOrdered, quotedPrice);
    res.json({ message: "Order product updated successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Deletes an existing order product record.
router.delete("/:orderID/:productID", async (req, res) => {
  try {
    const result = await orderProductModel.deleteOrderProduct(req.params.orderID, req.params.productID);
    res.json({ message: "Order product deleted successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Exports the order product router.
module.exports = router;