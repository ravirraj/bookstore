import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchBookDetail } from "../features/books/booksSlice";
import { addToCart } from "../features/cart/cartSlice";

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedBook, isLoadingDetail, detailError } = useSelector(
    (state) => state.books,
  );
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { isLoading: isCartLoading, error: cartError } = useSelector(
    (state) => state.cart,
  );
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (id) {
      dispatch(fetchBookDetail(id));
    }
  }, [id, dispatch]);

  if (isLoadingDetail) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-24 rounded bg-gray-200"></div>
            <div className="grid gap-8 md:grid-cols-2">
              <div className="aspect-square rounded-lg bg-gray-200"></div>
              <div className="space-y-4">
                <div className="h-8 w-3/4 rounded bg-gray-200"></div>
                <div className="h-6 w-1/2 rounded bg-gray-200"></div>
                <div className="space-y-2">
                  <div className="h-4 rounded bg-gray-200"></div>
                  <div className="h-4 rounded bg-gray-200"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (detailError || !selectedBook) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
            <h2 className="mb-2 text-xl font-semibold text-red-900">
              {detailError || "Book not found"}
            </h2>
            <Link
              to="/books"
              className="mt-4 inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              ← Back to Books
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleAddToCart = async () => {
    setFeedback("");

    if (!isAuthenticated) {
      navigate("/login", {
        state: { from: `/books/${selectedBook._id}` },
      });
      return;
    }

    try {
      await dispatch(
        addToCart({
          bookId: selectedBook._id,
          quantity: 1,
        }),
      ).unwrap();
      setFeedback("Added to cart");
    } catch {
      setFeedback("Failed to add to cart");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="mx-auto max-w-6xl">
        {/* Back Button */}
        <Link
          to="/books"
          className="mb-6 inline-flex items-center text-blue-600 transition hover:text-blue-700"
        >
          ← Back to Books
        </Link>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Book Cover */}
          <div className="flex items-center justify-center rounded-xl border border-gray-200 bg-white p-6">
            <img
              src={
                selectedBook.coverImage ||
                "https://placehold.co/400x600?text=No+Image"
              }
              alt={selectedBook.title}
              className="max-h-96 w-auto object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* Book Details */}
          <div className="space-y-6">
            {/* Genre Badge */}
            <div>
              <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-600">
                {selectedBook.genre}
              </span>
            </div>

            {/* Title */}
            <div>
              <h1 className="text-4xl font-bold text-gray-900">
                {selectedBook.title}
              </h1>
            </div>

            {/* Author */}
            <div>
              <p className="text-lg text-gray-600">
                by <span className="font-semibold">{selectedBook.author}</span>
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-2">
              <span className="text-2xl">⭐</span>
              <span className="text-lg font-semibold text-gray-900">
                {selectedBook.rating}
              </span>
              <span className="text-sm text-gray-600">(Rating)</span>
            </div>

            {/* Price & Stock */}
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <div className="mb-3 flex items-baseline justify-between">
                <span className="text-3xl font-bold text-gray-900">
                  ₹{Number(selectedBook.price).toFixed(2)}
                </span>
                <span
                  className={`text-sm font-semibold ${
                    selectedBook.stock > 0 ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {selectedBook.stock > 0
                    ? `${selectedBook.stock} in stock`
                    : "Out of stock"}
                </span>
              </div>
            </div>

            {/* Published Year */}
            <div className="text-sm text-gray-600">
              <span className="font-semibold">Published:</span>{" "}
              {selectedBook.publishedYear}
            </div>

            {/* Description */}
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <h3 className="mb-2 font-semibold text-gray-900">Description</h3>
              <p className="text-gray-700">{selectedBook.description}</p>
            </div>

            {/* Add to Cart */}
            {selectedBook.stock > 0 && (
              <div className="space-y-3">
                <button
                  onClick={handleAddToCart}
                  disabled={isCartLoading}
                  className="w-full rounded-lg bg-blue-600 px-6 py-3 text-lg font-semibold text-white transition hover:bg-blue-700 active:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isCartLoading ? "Adding..." : "Add to Cart"}
                </button>

                {(feedback || cartError) && (
                  <p
                    className={`text-sm ${
                      cartError || feedback.includes("Failed")
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    {cartError || feedback}
                  </p>
                )}
              </div>
            )}

            {selectedBook.stock === 0 && (
              <button
                disabled
                className="w-full rounded-lg bg-gray-400 px-6 py-3 text-lg font-semibold text-gray-700 cursor-not-allowed"
              >
                Out of Stock
              </button>
            )}

            {/* Book Info Summary */}
            <div className="grid grid-cols-2 gap-4 rounded-lg border border-gray-200 bg-white p-4 text-sm">
              <div>
                <p className="text-gray-600">Genre</p>
                <p className="font-semibold text-gray-900">
                  {selectedBook.genre}
                </p>
              </div>
              <div>
                <p className="text-gray-600">Published</p>
                <p className="font-semibold text-gray-900">
                  {selectedBook.publishedYear}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
