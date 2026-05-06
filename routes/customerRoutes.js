// Imports express and the customer model.
const express = require("express");
const router = express.Router();
const customerModel = require("../database-functions/customerModel");

// Gets customers using the search query values.
router.get("/", async (req, res) => {
  try {
    const { firstName = "", lastName = "", companyName = "", email = "" } = req.query;
    const result = await customerModel.searchCustomers(firstName, lastName, companyName, email);
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
  
// Gets full details for one customer.
router.get("/:customerID", async (req, res) => {
  try {
    const result = await customerModel.getCustomerDetails(req.params.customerID);
    res.json(result[0][0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Inserts a new customer record.
router.post("/", async (req, res) => {
  try {
    const {
      lastName,
      firstName,
      billingStreet,
      billingCity,
      billingState,
      billingZipCode,
      currentCreditLimit,
      salesRepID,
      company,
      companyWebsite,
      email,
      businessPhone,
      cellPhone,
      jobTitle,
      customerStatus,
      notes
    } = req.body;

    const result = await customerModel.insertCustomer(
      lastName,
      firstName,
      billingStreet,
      billingCity,
      billingState,
      billingZipCode,
      currentCreditLimit,
      salesRepID,
      company,
      companyWebsite,
      email,
      businessPhone,
      cellPhone,
      jobTitle,
      customerStatus,
      notes
    );

    res.status(201).json({ message: "Customer inserted successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Updates an existing customer record.
router.put("/:customerID", async (req, res) => {
  try {
    const {
      lastName,
      firstName,
      billingStreet,
      billingCity,
      billingState,
      billingZipCode,
      currentCreditLimit,
      salesRepID,
      company,
      companyWebsite,
      email,
      businessPhone,
      cellPhone,
      jobTitle,
      customerStatus,
      notes
    } = req.body;

    const result = await customerModel.updateCustomer(
      req.params.customerID,
      lastName,
      firstName,
      billingStreet,
      billingCity,
      billingState,
      billingZipCode,
      currentCreditLimit,
      salesRepID,
      company,
      companyWebsite,
      email,
      businessPhone,
      cellPhone,
      jobTitle,
      customerStatus,
      notes
    );

    res.json({ message: "Customer updated successfully", result: result[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Exports the customer router.
module.exports = router;