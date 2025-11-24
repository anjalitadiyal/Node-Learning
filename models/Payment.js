const mongoose = require("mongoose");
const dbTest2 = require("../test2");  // import test2 connection

const paymentSchema = new mongoose.Schema({
  orderId: { type: mongoose.Schema.Types.ObjectId },
  amount: Number,
  method: String,
  status: String
});

// Use dbTest2 instead of mongoose.model()
module.exports = dbTest2.model("Payment", paymentSchema, "payments");
