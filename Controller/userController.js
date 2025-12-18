// importing the bcrypt library
// So you can use its functions like:
// bcrypt.genSalt()
// bcrypt.hash()
// bcrypt.compare()
const bcrypt = require("bcryptjs");

const User = require("../models/User");


//create (POST)- add new user
exports.createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;


    //validation
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name , email and password are required"
      });
    }


    //check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      })
    }


    // hash password
    // bcrypt.genSalt() generates a random “salt” value that makes password hashing secure and unique.
    //“bcrypt, generate a salt and also remember that hashing must be done at security level 10.”
    // So 10 is NOT about salt length.
    // It is about hashing difficulty.
    const salt = await bcrypt.genSalt(10)


    // bcrypt.hash
    // This is the hashing function
    // It converts readable password → unreadable secure string
    // This is a one-way process (cannot go back)
    // bcrypt takes the user’s password and the generated salt, mixes them, works hard (using level 10), and creates a secure hashed password.
    const hashedPassword = await bcrypt.hash(password, salt)


    //create user
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({
      message: "User created successfully",

    });
  } catch (error) {
    res.status(500).json({
      message: "server error",
    });
  }
};





//GET - fetch all users
exports.getUsers = async (req, res) => {
  let isCancelled = false;
  req.on("aborted", () => {
    isCancelled = true;
    console.log("Request aborted by client")
  })
  try {
    const users = await User.find().select("-password");
    await new Promise(resolve => setTimeout(resolve, 10000)); //just add 
    if (isCancelled) return;
    res.status(200).json(users);
  } catch (error) {
    if (isCancelled) return
    res.status(500).json({
      message: "Error fetching users",
      error: error.message,
    });
  }
};







//put - updated the existing data
exports.updateUser = async (req, res) => {
  try {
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
  } catch (error) {
    res.status(500).json({
      message: "Error updating User",
      error: error.message
    })
  }






  // LOGIN USER (POST)
  exports.loginUser = async (req, res) => {
    try {
      const { email, password } = req.body;

      //Validation
      if (!email || !password) {
        return res.status(400).json({
          message: "Email and password are required",
        });
      }

      // Find user by email
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      // Compare password
      const isPasswordMatch = await bcrypt.compare(password, user.password);
      if (!isPasswordMatch) {
        return res.status(401).json({
          message: "Invalid credentials",
        });
      }

      // Success response
      res.status(200).json({
        message: "Login successful",
      });

    } catch (error) {
      res.status(500).json({
        message: "Server error",
        error: error.message,
      });
    }
  };

}