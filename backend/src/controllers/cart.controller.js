const mongoose = require("mongoose");
const Cart = require("../models/Cart");
const Book = require("../models/Book");

// Helper function to format cart response
const formatCartResponse = async (cart) => {
  if (!cart || cart.items.length === 0) {
    return {
      items: [],
      subtotal: 0,
      totalItems: 0,
    };
  }

  const populatedCart = await cart.populate("items.book");

  const subtotal = populatedCart.items.reduce((sum, item) => {
    return sum + item.book.price * item.quantity;
  }, 0);

  const totalItems = populatedCart.items.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  return {
    items: populatedCart.items.map((item) => ({
      book: item.book,
      quantity: item.quantity,
    })),
    subtotal: parseFloat(subtotal.toFixed(2)),
    totalItems,
  };
};

// GET /api/cart - Get current user's cart
const getCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate(
      "items.book",
    );

    if (!cart) {
      return res.status(200).json({
        success: true,
        data: {
          cart: {
            items: [],
            subtotal: 0,
            totalItems: 0,
          },
        },
      });
    }

    const formattedCart = await formatCartResponse(cart);

    return res.status(200).json({
      success: true,
      data: {
        cart: formattedCart,
      },
    });
  } catch (error) {
    return next(error);
  }
};

// POST /api/cart/add - Add item to cart
const addToCart = async (req, res, next) => {
  try {
    const { bookId, quantity = 1 } = req.body;

    if (!bookId) {
      res.status(400);
      throw new Error("Book ID is required");
    }

    if (!mongoose.Types.ObjectId.isValid(bookId)) {
      res.status(400);
      throw new Error("Invalid book ID format");
    }

    if (quantity < 1) {
      res.status(400);
      throw new Error("Quantity must be at least 1");
    }

    // Validate book exists and has stock
    const book = await Book.findById(bookId);
    if (!book) {
      res.status(404);
      throw new Error("Book not found");
    }

    if (book.stock <= 0) {
      res.status(400);
      throw new Error("Book is out of stock");
    }

    // Get or create cart
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    // Check if book already in cart
    const existingItem = cart.items.find(
      (item) => item.book.toString() === bookId,
    );

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;
      if (newQuantity > book.stock) {
        res.status(400);
        throw new Error(
          `Cannot add ${quantity} more. Only ${book.stock - existingItem.quantity} available.`,
        );
      }
      existingItem.quantity = newQuantity;
    } else {
      if (quantity > book.stock) {
        res.status(400);
        throw new Error(`Only ${book.stock} items available in stock`);
      }
      cart.items.push({ book: bookId, quantity });
    }

    await cart.save();

    const formattedCart = await formatCartResponse(cart);

    return res.status(200).json({
      success: true,
      message: "Item added to cart",
      data: {
        cart: formattedCart,
      },
    });
  } catch (error) {
    return next(error);
  }
};

// PUT /api/cart/update - Update item quantity in cart
const updateCartItem = async (req, res, next) => {
  try {
    const { bookId, quantity } = req.body;

    if (!bookId) {
      res.status(400);
      throw new Error("Book ID is required");
    }

    if (!mongoose.Types.ObjectId.isValid(bookId)) {
      res.status(400);
      throw new Error("Invalid book ID format");
    }

    if (quantity === undefined || quantity === null) {
      res.status(400);
      throw new Error("Quantity is required");
    }

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      res.status(404);
      throw new Error("Cart not found");
    }

    const item = cart.items.find((item) => item.book.toString() === bookId);
    if (!item) {
      res.status(404);
      throw new Error("Item not found in cart");
    }

    // If quantity <= 0, remove item
    if (quantity <= 0) {
      cart.items = cart.items.filter((item) => item.book.toString() !== bookId);
    } else {
      // Validate stock
      const book = await Book.findById(bookId);
      if (!book) {
        res.status(404);
        throw new Error("Book not found");
      }

      if (quantity > book.stock) {
        res.status(400);
        throw new Error(`Only ${book.stock} items available in stock`);
      }

      item.quantity = quantity;
    }

    await cart.save();

    const formattedCart = await formatCartResponse(cart);

    return res.status(200).json({
      success: true,
      message: "Cart updated",
      data: {
        cart: formattedCart,
      },
    });
  } catch (error) {
    return next(error);
  }
};

// DELETE /api/cart/remove/:bookId - Remove specific item from cart
const removeFromCart = async (req, res, next) => {
  try {
    const { bookId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(bookId)) {
      res.status(400);
      throw new Error("Invalid book ID format");
    }

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      res.status(404);
      throw new Error("Cart not found");
    }

    const item = cart.items.find((item) => item.book.toString() === bookId);
    if (!item) {
      res.status(404);
      throw new Error("Item not found in cart");
    }

    cart.items = cart.items.filter((item) => item.book.toString() !== bookId);
    await cart.save();

    const formattedCart = await formatCartResponse(cart);

    return res.status(200).json({
      success: true,
      message: "Item removed from cart",
      data: {
        cart: formattedCart,
      },
    });
  } catch (error) {
    return next(error);
  }
};

// DELETE /api/cart/clear - Clear entire cart
const clearCart = async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.status(200).json({
        success: true,
        message: "Cart cleared",
        data: {
          cart: {
            items: [],
            subtotal: 0,
            totalItems: 0,
          },
        },
      });
    }

    cart.items = [];
    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart cleared",
      data: {
        cart: {
          items: [],
          subtotal: 0,
          totalItems: 0,
        },
      },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
};
