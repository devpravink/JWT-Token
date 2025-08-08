const express = require("express");
const {
  register,
  login,
  protectedRoute,
  logout,
} = require("../controllers/authcontroller");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/protected", protectedRoute);
router.post("/logout", logout);
 
module.exports = router;
