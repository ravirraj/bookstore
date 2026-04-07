import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import BookCard from "../components/books/BookCard";
import BookFilters from "../components/books/BookFilters";
import Pagination from "../components/books/Pagination";
import { fetchBooks } from "../features/books/booksSlice";

const Books = () => {
  const dispatch = useDispatch();
  const { books, pagination, isLoading, error } = useSelector(
    (state) => state.books,
  );

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    dispatch(
      fetchBooks({
        search: search || undefined,
        genre: genre || undefined,
        sort,
        page,
        limit: 12,
      }),
    );
  }, [dispatch, search, genre, sort, page]);

  const handleGenreChange = (value) => {
    setGenre(value);
    setPage(1);
  };

  const handleSortChange = (value) => {
    setSort(value);
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pagination.totalPages) return;
    setPage(newPage);
  };

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Books Catalog
          </h1>
          <p className="text-sm text-gray-600">
            Discover your next favorite read.
          </p>
        </div>
        <p className="text-sm font-medium text-gray-700">
          Total: {pagination.totalBooks} books
        </p>
      </div>

      <BookFilters
        search={searchInput}
        genre={genre}
        sort={sort}
        onSearchChange={setSearchInput}
        onGenreChange={handleGenreChange}
        onSortChange={handleSortChange}
      />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={`skeleton-${i + 1}`}
              className="h-96 animate-pulse rounded-xl border border-gray-200 bg-gray-100"
            />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-700">
          {error}
        </div>
      ) : books.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center text-gray-600">
          No books found. Try changing your filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {books.map((book) => (
            <BookCard key={book._id} book={book} />
          ))}
        </div>
      )}

      <Pagination
        currentPage={pagination.currentPage}
        totalPages={pagination.totalPages}
        onPageChange={handlePageChange}
      />
    </section>
  );
};

export default Books;
