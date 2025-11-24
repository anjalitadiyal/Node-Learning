const User = require("../models/User");
//create (POST)- add new user
exports.createUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: "Name and email are required" });
    }

    const newUser = new User({ name, email });
    await newUser.save();

    res.status(201).json({
      message: "User created successfully",
      data: newUser,
    });
  } catch (error) {
    res.status(500).json({
      message: "server error",
    });
  }
};





//GET - fetch all users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching users",
      error: error.message,
    });
  }
};







//put - updated the existing data
exports.updateUser = async(req , res)=>{
 try{
   const { id } = req.params;              // Extract 'id' directly
   const { name, email } = req.body;      // Extract both 'name' and 'email' in one go

   const updatedUser = await User.findByIdAndUpdate(
     id,
     { name, email },
     { new: true }   //  { new: true } → returns the updated data
   );
   if (!updatedUser) {
     return res.status(404).json({ message: "User not found" });
   }
   res.status(200).json({
     message: "user updated successfully",
     data: updatedUser,
   });
 }catch(error){
    res.status(500).json({
      message:"Error updating User",
      error:error.message
    })
  }
}