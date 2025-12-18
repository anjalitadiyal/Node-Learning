// 1 get method

// const express = require("express");
// const app = express();

// app.get ("/",(req,res)=>{
//     res.send("This is Home Page")
// })

// app.listen(3000);

























// 2 post method

// const express = require("express");
// const app = express();
// app.use(express.json());

// let user = [
//   {
//     id: 1,
//     name: "anjali",
//   },
//   {
//     id: 2,
//     name: "priya",
//   },
// ];

// app.post("/user", (req, res) => {
//   const newuser = req.body;
//   user.push(newuser);
//   res.json({ message: "user added successfully", user });
// });

// app.get("/user", (req, res)=>{
//     res.json(user)
// });
// app.listen(3000);















// 3 put method

// const express = require("express");
// const app = express();

// app.use(express.json());

// let products = [
//   { id: 1, name: "Laptop", price: 60000 },
//   { id: 2, name: "Phone", price: 25000 },
// ];

// app.get("/products", (req, res) => {
//   res.json(products);
// });

// app.put("/products/:id", (req, res) => {
//   const productId = parseInt(req.params.id);
//   const updatedData = req.body;

//   const product = products.find((p) => p.id === productId);

//   if (!product) {
//     return res.status(404).json({ message: "Product not found" });
//   }

//   if (updatedData.price) {
//     product.price = updatedData.price;
//   }

//   res.json({
//     message: "Product updated successfully",
//     product,
//     products,
//   });
// });

// app.listen(3000);




















// 4 Delete method
// const express = require("express");
// const app = express();

// app.use (express.json());
// let products=[
//     {
//         id:1 , name:"Laptop" , price :3000
//     },{
//         id:2 , name:"Phone", price:4000
//     },{
//         id:3, name:"Tablet", price:5000
//     }
// ]
// app.get("/products",(req , res)=>{
//     res.json(products)
// })
// /product/:id means:
// The client will send a DELETE request with an ID in the URL.
// app.delete("/product/:id" ,(req,res)=>{

//    const productId = parseInt(req.params.id);

//    const productIndex = products.findIndex((p)=>p.id === productId);

//    if(productIndex === -1){
//     return res. status (404).json ({message : "product not found "})
//    }

// So it’s not saying “delete the product whose id = 1,”
// it’s saying “delete one element at the found index.”

//  const deletedProduct = products. splice (productIndex , 1);
//  res.json({
//     message : "product deleted successfully",
//     deleted : deletedProduct[0],
//     remainingProducts:products,

//  });
// });
// app.listen(3000)
















const compression = require("compression")
const express = require("express");

//importing the Mongoose library, which connects your server to your database (MongoDB Atlas) or (the special tool that lets your Node.js server talk to MongoDB)..
const mongoose = require("mongoose");


const cors = require("cors");
const app = express();

//enable gzip compression
app.use(compression({ threshold: 0 }))

//Middleware to parse JSON requests
app.use(express.json());

//cors middlewear define here 
//Development (current)
app.use(cors());


// Production (Future)
// app.use(
//   cors({
//     origin: "https://myapp.com"
//   })
// );



//Import Global Rate Limiter
const { globalLimiter } = require("./middleWare/rateLimiter")

// Apply Global Rate Limiter to ALL routes
app.use(globalLimiter);

//Import your routes
const userRoutes = require("./routes/userRoutes")
const productRoutes = require("./routes/productRoutes")
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");



//Connect to MongoDB Atlas
if (process.env.NODE_ENV !== "test") {
  mongoose
    .connect("mongodb+srv://test:test123@test.t67lwqo.mongodb.net/?appName=Test")
    .then(() => console.log("connected to MongoDB Atlas"))
    .catch((err) => console.error("MongoDB connection error:", err));
}




//It says: “Any request that starts with /users → send it to userRoutes.js.”
app.use("/users", userRoutes);
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);
app.use("/payments", paymentRoutes);


//export app for testing
module.exports = app;

if (require.main === module) {
  app.listen(3000, () => {
    console.log("Server is running on port 3000");
  });
}
