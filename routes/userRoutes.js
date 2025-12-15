const express = require("express")

const router = express.Router()

const userController = require("../Controller/userController")
const tokenBucketLimiter = require("../middleWare/tokenLimiter");


router.get("/getUsers", userController.getUsers);
router.post("/createUser", tokenBucketLimiter, userController.createUser);
router.put("/:id", userController.updateUser)


module.exports = router;