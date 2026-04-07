const mongoose = require("mongoose");
const Book = require("../models/Book");

const getBooks = async (req, res, next) => {
  try {
    const { search, genre, sort = "newest", page = 1, limit = 12 } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { author: { $regex: search, $options: "i" } },
      ];
    }

    if (genre) {
      query.genre = { $regex: `^${genre}$`, $options: "i" };
    }

    const sortMap = {
      newest: { createdAt: -1 },
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      rating_desc: { rating: -1 },
    };

    const sortOption = sortMap[sort] || sortMap.newest;

    const currentPage = Math.max(parseInt(page, 10) || 1, 1);
    const perPage = Math.max(parseInt(limit, 10) || 12, 1);
    const skip = (currentPage - 1) * perPage;

    const [books, totalBooks] = await Promise.all([
      Book.find(query).sort(sortOption).skip(skip).limit(perPage),
      Book.countDocuments(query),
    ]);

    const totalPages = Math.ceil(totalBooks / perPage) || 1;

    return res.status(200).json({
      success: true,
      data: {
        books,
        pagination: {
          totalBooks,
          totalPages,
          currentPage,
          limit: perPage,
        },
      },
    });
  } catch (error) {
    return next(error);
  }
};

const getBookById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(404);
      throw new Error("Book not found");
    }

    const book = await Book.findById(id);

    if (!book) {
      res.status(404);
      throw new Error("Book not found");
    }

    return res.status(200).json({
      success: true,
      data: {
        book,
      },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getBooks,
  getBookById,
};
