const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const {register}= require("../controller/authController")
router.post("/register",register);
router.post("/login",login);
router.get("/profile",authMiddleware,profile);

module.exports = router;