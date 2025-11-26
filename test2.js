const mongoose = require("mongoose");



// mongoose.createConnection() allows sending data to test2
const dbTest2 = mongoose.createConnection(
  "mongodb+srv://test:test123@test.t67lwqo.mongodb.net/test2"
);


module.exports = dbTest2;


