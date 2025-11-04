const express = require("express");
const { addToCart, getUserCart, updateCart } = require("../Controllers/cartController");
const auth = require("../Middleware/auth");

const router = express.Router();

router.post("/add-cart", auth, addToCart);
router.post("/get-cart", auth, getUserCart);
router.post("/update-cart", auth, updateCart);

module.exports = router;
