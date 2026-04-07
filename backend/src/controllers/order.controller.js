const mongoose = require("mongoose");
const Book = require("../models/Book");
const Cart = require("../models/Cart");
const Order = require("../models/Order");

const isValidShippingAddress = (address = {}) => {
  const requiredFields = [
    "fullName",
    "addressLine1",
    "city",
    "state",
    "postalCode",
    "country",
  ];

  return requiredFields.every(
    (field) => typeof address[field] === "string" && address[field].trim(),
  );
};

const formatSingleOrderResponse = (order) => ({
  _id: order._id,
  user: order.user,
  items: order.items,
  totalAmount: order.totalAmount,
  paymentMethod: order.paymentMethod,
  paymentStatus: order.paymentStatus,
  orderStatus: order.orderStatus,
  shippingAddress: order.shippingAddress,
  createdAt: order.createdAt,
  updatedAt: order.updatedAt,
});

// POST /api/orders/checkout
const checkout = async (req, res, next) => {
  try {
    const { paymentMethod, shippingAddress } = req.body;

    if (!paymentMethod || typeof paymentMethod !== "string") {
      res.status(400);
      throw new Error("Payment method is required");
    }

    if (!isValidShippingAddress(shippingAddress)) {
      res.status(400);
      throw new Error("Complete shipping address is required");
    }

    const cart = await Cart.findOne({ user: req.user._id }).populate(
      "items.book",
    );

    if (!cart || !cart.items.length) {
      res.status(400);
      throw new Error("Cart is empty");
    }

    for (const cartItem of cart.items) {
      if (!cartItem.book) {
        res.status(404);
        throw new Error("One or more books in cart were not found");
      }

      if (cartItem.quantity > cartItem.book.stock) {
        res.status(400);
        throw new Error(
          `Insufficient stock for \"${cartItem.book.title}\". Available: ${cartItem.book.stock}`,
        );
      }
    }

    const orderItems = cart.items.map((cartItem) => ({
      book: cartItem.book._id,
      titleSnapshot: cartItem.book.title,
      priceSnapshot: cartItem.book.price,
      quantity: cartItem.quantity,
    }));

    const totalAmount = orderItems.reduce(
      (sum, item) => sum + item.priceSnapshot * item.quantity,
      0,
    );

    const createdOrder = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalAmount: Number(totalAmount.toFixed(2)),
      paymentMethod: paymentMethod.trim(),
      shippingAddress: {
        fullName: shippingAddress.fullName.trim(),
        addressLine1: shippingAddress.addressLine1.trim(),
        city: shippingAddress.city.trim(),
        state: shippingAddress.state.trim(),
        postalCode: shippingAddress.postalCode.trim(),
        country: shippingAddress.country.trim(),
      },
    });

    await Promise.all(
      cart.items.map(async (cartItem) => {
        const latestBook = await Book.findById(cartItem.book._id);

        if (!latestBook) {
          throw new Error("Book not found while updating stock");
        }

        if (cartItem.quantity > latestBook.stock) {
          throw new Error(
            `Stock changed for \"${latestBook.title}\". Please update your cart and try again`,
          );
        }

        latestBook.stock -= cartItem.quantity;
        await latestBook.save();
      }),
    );

    cart.items = [];
    await cart.save();

    const order = await Order.findById(createdOrder._id).populate("items.book");

    return res.status(201).json({
      success: true,
      data: {
        order: formatSingleOrderResponse(order),
      },
    });
  } catch (error) {
    return next(error);
  }
};

// GET /api/orders/my-orders
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .select(
        "_id totalAmount paymentMethod paymentStatus orderStatus createdAt updatedAt items",
      );

    const summaryOrders = orders.map((order) => ({
      _id: order._id,
      totalAmount: order.totalAmount,
      totalItems: order.items.reduce((sum, item) => sum + item.quantity, 0),
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      orderStatus: order.orderStatus,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    }));

    return res.status(200).json({
      success: true,
      data: {
        orders: summaryOrders,
      },
    });
  } catch (error) {
    return next(error);
  }
};

// GET /api/orders/:id
const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(404);
      throw new Error("Order not found");
    }

    const order = await Order.findById(id).populate("items.book");

    if (!order) {
      res.status(404);
      throw new Error("Order not found");
    }

    if (order.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error("Not authorized to access this order");
    }

    return res.status(200).json({
      success: true,
      data: {
        order: formatSingleOrderResponse(order),
      },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  checkout,
  getMyOrders,
  getOrderById,
};
