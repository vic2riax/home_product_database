// Imports express and the sales rep model.
const express = require("express");
const router = express.Router();
const salesRepModel = require("../database-functions/salesRepModel");

// Gets all sales reps.
router.get("/", async (req, res) => {
  try {
    const result = await salesRepModel.getAllSalesReps();
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gets manager options for a drop-down.
router.get("/managers/options", async (req, res) => {
  try {
    const result = await salesRepModel.getManagerLookupOptions();
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Validates whether a sales rep ID exists.
router.get("/validate/:salesRepID", async (req, res) => {
  try {
    const result = await salesRepModel.validateSalesRepID(req.params.salesRepID);
    res.json(result[0][0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gets full details for one sales rep.
router.get("/:salesRepID", async (req, res) => {
  try {
    const result = await salesRepModel.getSalesRepDetails(req.params.salesRepID);
    res.json(result[0][0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Inserts a new sales rep record.
router.post("/", async (req, res) => {
  try {
    const {
      salesRepID,
      lastName,
      firstName,
      businessPhone,
      cellPhone,
      homePhone,
      fax,
      jobTitle,
      homeStreet,
      homeCity,
      homeState,
      homeZipCode,
      commissionRate,
      managerID
    } = req.body;

    const result = await salesRepModel.insertSalesRep(
      salesRepID,
      lastName,
      firstName,
      businessPhone,
      cellPhone,
      homePhone,
      fax,
      jobTitle,
      homeStreet,
      homeCity,
      homeState,
      homeZipCode,
      commissionRate,
      managerID
    );

    res.status(201).json({ message: "Sales rep inserted successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Updates an existing sales rep record.
router.put("/:salesRepID", async (req, res) => {
  try {
    const {
      lastName,
      firstName,
      businessPhone,
      cellPhone,
      homePhone,
      fax,
      jobTitle,
      homeStreet,
      homeCity,
      homeState,
      homeZipCode,
      commissionRate,
      managerID
    } = req.body;

    const result = await salesRepModel.updateSalesRep(
      req.params.salesRepID,
      lastName,
      firstName,
      businessPhone,
      cellPhone,
      homePhone,
      fax,
      jobTitle,
      homeStreet,
      homeCity,
      homeState,
      homeZipCode,
      commissionRate,
      managerID
    );

    res.json({ message: "Sales rep updated successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Deletes an existing sales rep record.
router.delete("/:salesRepID", async (req, res) => {
  try {
    const result = await salesRepModel.deleteSalesRep(req.params.salesRepID);
    res.json({ message: "Sales rep deleted successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Exports the sales rep router.
module.exports = router;