const express = require("express");
const router = express.Router();

const paymentController = require("../Controller/paymentController");

router.post("/createPayment", paymentController.createPayment);
router.get("/getPayments", paymentController.getPayments);

module.exports = router;
