
//👉 “Bring the test2 database connection into this file.”
//So now your Order model can use the test2 connection instead of the default connection.


const dbTest2=require("../test2")
const mongoose = require("mongoose");


const orderSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
  name: String,
  price: Number,
  qty: Number
});

module.exports = dbTest2.model("Order", orderSchema, "order");


//✔ dbTest2.model() : Use test2 database to store this model.

// ✔ "Order" : Model name (used inside your backend).

//  orderSchema : Shape/structure of the data.

//✔ "order" : Collection name inside test2 database.