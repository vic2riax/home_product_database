// Imports express and the order model.
const express = require("express");
const router = express.Router();
const orderModel = require("../database-functions/orderModel");

// Gets all orders.
router.get("/", async (req, res) => {
  try {
    const result = await orderModel.getAllOrders();
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gets all orders for one customer.
router.get("/customer/:customerID", async (req, res) => {
  try {
    const result = await orderModel.getCustomerOrders(req.params.customerID);
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gets outstanding orders for one customer.
router.get("/customer/:customerID/outstanding", async (req, res) => {
  try {
    const result = await orderModel.getCustomerOutstandingOrders(req.params.customerID);
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gets totals for one order.
router.get("/:orderID/totals", async (req, res) => {
  try {
    const result = await orderModel.getOrderTotals(req.params.orderID);
    res.json(result[0][0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gets the balance due for one order.
router.get("/:orderID/balance-due", async (req, res) => {
  try {
    const result = await orderModel.getOrderBalanceDue(req.params.orderID);
    res.json(result[0][0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gets full details for one order.
router.get("/:orderID", async (req, res) => {
  try {
    const result = await orderModel.getOrderDetails(req.params.orderID);
    res.json(result[0][0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Inserts a new order record.
router.post("/", async (req, res) => {
  try {
    const {
      orderID,
      customerID,
      orderDate,
      orderShippingDate,
      paymentStatus,
      shippingMethod,
      salesTaxRate
    } = req.body;

    const result = await orderModel.insertOrder(
      orderID,
      customerID,
      orderDate,
      orderShippingDate,
      paymentStatus,
      shippingMethod,
      salesTaxRate
    );

    res.status(201).json({ message: "Order inserted successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Updates an existing order record.
router.put("/:orderID", async (req, res) => {
  try {
    const {
      customerID,
      orderDate,
      orderShippingDate,
      paymentStatus,
      shippingMethod,
      salesTaxRate
    } = req.body;

    const result = await orderModel.updateOrder(
      req.params.orderID,
      customerID,
      orderDate,
      orderShippingDate,
      paymentStatus,
      shippingMethod,
      salesTaxRate
    );

    res.json({ message: "Order updated successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Deletes an existing order record.
router.delete("/:orderID", async (req, res) => {
  try {
    const result = await orderModel.deleteOrder(req.params.orderID);
    res.json({ message: "Order deleted successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Updates the order payment status after a payment.
router.patch("/:orderID/payment-status", async (req, res) => {
  try {
    const result = await orderModel.updateOrderPaymentStatusAfterPayment(req.params.orderID);
    res.json({ message: "Order payment status updated successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Exports the order router.
module.exports = router;