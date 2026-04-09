const router = require("express").Router();
const {
  register,
  login,
} = require("../controllers/authController");

// student register
router.post("/register", register);

// login (admin + student)
router.post("/login", login);

module.exports = router;