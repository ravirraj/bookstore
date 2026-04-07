import { Link } from "react-router-dom";

const BookCard = ({ book }) => {
  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-lg">
      <img
        src={book.coverImage || "https://placehold.co/400x600?text=No+Image"}
        alt={book.title}
        className="h-64 w-full object-cover"
      />

      <div className="space-y-2 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
          {book.genre}
        </p>

        <h3 className="line-clamp-2 text-lg font-semibold text-gray-900">
          {book.title}
        </h3>

        <p className="text-sm text-gray-600">by {book.author}</p>

        <div className="flex items-center justify-between pt-1">
          <span className="text-xl font-bold text-gray-900">
            ₹{Number(book.price).toFixed(2)}
          </span>
          <span className="rounded-full bg-yellow-100 px-2 py-1 text-xs font-medium text-yellow-800">
            ⭐ {book.rating}
          </span>
        </div>

        <Link
          to={`/books/${book._id}`}
          className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          View Details
        </Link>
      </div>
    </article>
  );
};

export default BookCard;
