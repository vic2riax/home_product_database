// Imports express and the product model.
const express = require("express");
const router = express.Router();
const productModel = require("../database-functions/productModel");

// Gets products using the search term.
router.get("/", async (req, res) => {
  try {
    const { searchTerm = "" } = req.query;
    const result = await productModel.searchProducts(searchTerm);
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gets distinct product classes for a drop-down.
router.get("/classes/options", async (req, res) => {
  try {
    const result = await productModel.getProductClassOptions();
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gets products that are currently in stock.
router.get("/in-stock", async (req, res) => {
  try {
    const result = await productModel.getInStockProducts();
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gets full details for one product.
router.get("/:productID", async (req, res) => {
  try {
    const result = await productModel.getProductDetails(req.params.productID);
    res.json(result[0][0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Inserts a new product record.
router.post("/", async (req, res) => {
  try {
    const {
      productName,
      productDescription,
      productUnitPrice,
      productUnitsOnHand,
      productClass
    } = req.body;

    const result = await productModel.insertProduct(
      productName,
      productDescription,
      productUnitPrice,
      productUnitsOnHand,
      productClass
    );

    res.status(201).json({ message: "Product inserted successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Updates an existing product record.
router.put("/:productID", async (req, res) => {
  try {
    const {
      productName,
      productDescription,
      productUnitPrice,
      productUnitsOnHand,
      productClass
    } = req.body;

    const result = await productModel.updateProduct(
      req.params.productID,
      productName,
      productDescription,
      productUnitPrice,
      productUnitsOnHand,
      productClass
    );

    res.json({ message: "Product updated successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Deletes an existing product record.
router.delete("/:productID", async (req, res) => {
  try {
    const result = await productModel.deleteProduct(req.params.productID);
    res.json({ message: "Product deleted successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Decrements stock for one product.
router.patch("/:productID/decrement-stock", async (req, res) => {
  try {
    const { quantityOrdered } = req.body;
    const result = await productModel.decrementProductStock(req.params.productID, quantityOrdered);
    res.json({ message: "Product stock updated successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Exports the product router.
module.exports = router;