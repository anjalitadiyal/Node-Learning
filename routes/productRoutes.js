const express = require("express");
const router = express.Router();

const ProductController = require("../Controller/ProductController")

router.post("/createProduct", ProductController.createProduct);
router.get("/getProducts", ProductController.getProducts)

module.exports = router;
