// Imports express and the dashboard model.
const express = require("express");
const router = express.Router();
const dashboardModel = require("../database-functions/dashboardModel");

// Gets the dashboard KPI summary values.
router.get("/kpis", async (req, res) => {
  try {
    const result = await dashboardModel.getDashboardKpiSnapshot();
    res.json(result[0][0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Gets the recent orders list for the dashboard.
router.get("/recent-orders", async (req, res) => {
  try {
    const result = await dashboardModel.getRecentOrdersForDashboard();
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Exports the dashboard router.
module.exports = router;