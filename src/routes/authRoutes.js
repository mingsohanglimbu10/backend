const express = require("express");
const { register, login, getAllUsers, deleteUser } = require("../controllers/authController");
const router = express.Router();


// Route for user registration
router.post("/register", register);

//http methods:
//GET: to fetch data from database
//POST: to send data in database
//PUT: to update whole data(like name, email, photo at once) in database 
//DRELETE: to delete data from database
//PATCH: to update single field updates
// OPTIONS: to describe the communication options for a resource (used in CORS preflight requests)
// HEAD: to fetch only the headers of a resource, without the body

router.post("/login",login);


router.get("/allusers",getAllUsers)

router.delete("/delete/:userId",deleteUser)

module.exports = router;