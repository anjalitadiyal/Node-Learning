const express = require ("express")

const router = express.Router()

const userController = require("../Controller/userController")

router.get("/getUsers", userController.getUsers);
 router.post("/createUser", userController.createUser);
 router.put("/:id" , userController.updateUser)


 module.exports=router;



 