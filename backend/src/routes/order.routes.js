const express = require("express");
const { protect } = require("../middlewares/auth.middleware");
const {
  checkout,
  getMyOrders,
  getOrderById,
} = require("../controllers/order.controller");

const router = express.Router();

router.use(protect);

router.post("/checkout", checkout);
router.get("/my-orders", getMyOrders);
router.get("/:id", getOrderById);

module.exports = router;
