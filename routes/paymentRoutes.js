// Imports express and the payment model.
const express = require("express");
const router = express.Router();
const paymentModel = require("../database-functions/paymentModel");

// Gets all payments for one customer.
router.get("/customer/:customerID/payments", async (req, res) => {
  try {
    const result = await paymentModel.getCustomerPayments(req.params.customerID);
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gets all payments for one order.
router.get("/order/:orderID", async (req, res) => {
  try {
    const result = await paymentModel.getOrderPayments(req.params.orderID);
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Inserts a new payment record.
router.post("/", async (req, res) => {
  try {
    const {
      paymentID,
      customerID,
      orderID,
      paymentDate,
      cardholdersName,
      paymentAmount,
      paymentMethod,
      creditCardNumber,
      creditCardExpirationDate,
      isCreditCard
    } = req.body;

    const result = await paymentModel.insertPayment(
      paymentID,
      customerID,
      orderID,
      paymentDate,
      cardholdersName,
      paymentAmount,
      paymentMethod,
      creditCardNumber,
      creditCardExpirationDate,
      isCreditCard
    );

    res.status(201).json({ message: "Payment inserted successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Updates an existing payment record.
router.put("/:paymentID", async (req, res) => {
  try {
    const {
      customerID,
      orderID,
      paymentDate,
      cardholdersName,
      paymentAmount,
      paymentMethod,
      creditCardNumber,
      creditCardExpirationDate,
      isCreditCard
    } = req.body;

    const result = await paymentModel.updatePayment(
      req.params.paymentID,
      customerID,
      orderID,
      paymentDate,
      cardholdersName,
      paymentAmount,
      paymentMethod,
      creditCardNumber,
      creditCardExpirationDate,
      isCreditCard
    );

    res.json({ message: "Payment updated successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Deletes an existing payment record.
router.delete("/:paymentID", async (req, res) => {
  try {
    const result = await paymentModel.deletePayment(req.params.paymentID);
    res.json({ message: "Payment deleted successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Exports the payment router.
module.exports = router;