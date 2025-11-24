const express = require("express");
const router = express.Router();

const orderController = require("../Controller/orderController");

// Create order
router.post("/createOrder", orderController.createOrder);

// Get all orders
router.get("/getOrders", orderController.getOrders);

module.exports = router;
