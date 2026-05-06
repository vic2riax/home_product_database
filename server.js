// THIS FILE SETS UP AND STARTS THE BACKEND SERVER, CONNECTS THE FRONTEND FILES, 
// AND LINKS THE PRODUCT ROUTES TO THE APPLICATION

// Imports Express so the app can create and run a server
const express = require("express");

// Imports the path module so file paths can be built correctly
const path = require("path");

// Creates the main Express application
const app = express();

// Imports the product routes file
const productRoutes = require("./routes/productRoutes");

// Imports the payment routes file
const paymentRoutes = require("./routes/paymentRoutes");

// Imports the customer routes file
const customerRoutes = require("./routes/customerRoutes");

// Imports the order routes file
const orderRoutes = require("./routes/orderRoutes");

// Lets the server read JSON data sent from the frontend
app.use(express.json());

// Serves the frontend files from the public folder
app.use(express.static(path.join(__dirname, "public")));

// Connects all product-related routes to the /api/products URL
app.use("/api/products", productRoutes);

// Connects all payment-related routes to the /api/payments URL
app.use("/api/payments", paymentRoutes);

// Connects all customer-related routes to the /api/customers URL
app.use("/api/customers", customerRoutes);

// Connects all order-related routes to the /api/orders URL
app.use("/api/orders", orderRoutes);

// Stores the port number the server will use
const PORT = 3000;

// Starts the server and listens for requests on the chosen port
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});