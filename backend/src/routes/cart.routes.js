const express = require("express");
const { protect } = require("../middlewares/auth.middleware");
const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} = require("../controllers/cart.controller");

const router = express.Router();

// All cart routes are protected
router.use(protect);

router.get("/", getCart);
router.post("/add", addToCart);
router.put("/update", updateCartItem);
router.delete("/remove/:bookId", removeFromCart);
router.delete("/clear", clearCart);

module.exports = router;
