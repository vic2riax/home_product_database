// Imports express and the warehouse model.
const express = require("express");
const router = express.Router();
const warehouseModel = require("../database-functions/warehouseModel");

// Gets all warehouses.
router.get("/", async (req, res) => {
  try {
    const result = await warehouseModel.getAllWarehouses();
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gets warehouse lookup options.
router.get("/lookup/options", async (req, res) => {
  try {
    const result = await warehouseModel.getWarehouseLookupOptions();
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gets full details for one warehouse.
router.get("/:warehouseID", async (req, res) => {
  try {
    const result = await warehouseModel.getWarehouseDetails(req.params.warehouseID);
    res.json(result[0][0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Inserts a new warehouse record.
router.post("/", async (req, res) => {
  try {
    const {
      address1,
      address2,
      city,
      state,
      zipCode,
      generalPhoneNumber,
      supervisor,
      supervisorPhone,
      capacity,
      numberOfEmployees
    } = req.body;

    const result = await warehouseModel.insertWarehouse(
      address1,
      address2,
      city,
      state,
      zipCode,
      generalPhoneNumber,
      supervisor,
      supervisorPhone,
      capacity,
      numberOfEmployees
    );

    res.status(201).json({ message: "Warehouse inserted successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Updates an existing warehouse record.
router.put("/:warehouseID", async (req, res) => {
  try {
    const {
      address1,
      address2,
      city,
      state,
      zipCode,
      generalPhoneNumber,
      supervisor,
      supervisorPhone,
      capacity,
      numberOfEmployees
    } = req.body;

    const result = await warehouseModel.updateWarehouse(
      req.params.warehouseID,
      address1,
      address2,
      city,
      state,
      zipCode,
      generalPhoneNumber,
      supervisor,
      supervisorPhone,
      capacity,
      numberOfEmployees
    );

    res.json({ message: "Warehouse updated successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Deletes an existing warehouse record.
router.delete("/:warehouseID", async (req, res) => {
  try {
    const result = await warehouseModel.deleteWarehouse(req.params.warehouseID);
    res.json({ message: "Warehouse deleted successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Exports the warehouse router.
module.exports = router;