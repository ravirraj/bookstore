import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../features/auth/authSlice";
import { fetchCart } from "../features/cart/cartSlice";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { cart } = useSelector((state) => state.cart);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchCart());
    }
  }, [dispatch, isAuthenticated]);

  const handleLogout = () => {
    dispatch(logoutUser());
    setIsOpen(false);
  };

  return (
    <nav className="bg-gray-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-blue-400">
            📚 BookStore
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6">
            <Link to="/" className="hover:text-blue-400 transition">
              Home
            </Link>
            <Link to="/books" className="hover:text-blue-400 transition">
              Books
            </Link>
            <Link
              to="/cart"
              className="relative inline-flex items-center hover:text-blue-400 transition"
            >
              Cart
              {cart?.totalItems > 0 && (
                <span className="ml-2 inline-flex min-w-5 items-center justify-center rounded-full bg-blue-500 px-1.5 py-0.5 text-xs font-semibold text-white">
                  {cart.totalItems}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <>
                <Link to="/profile" className="hover:text-blue-400 transition">
                  {user?.name}
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="hover:text-blue-400 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-400 transition">
                  Login
                </Link>
                <Link to="/register" className="hover:text-blue-400 transition">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 flex flex-col gap-4 pb-4">
            <Link
              to="/"
              className="hover:text-blue-400 transition"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/books"
              className="hover:text-blue-400 transition"
              onClick={() => setIsOpen(false)}
            >
              Books
            </Link>
            <Link
              to="/cart"
              className="inline-flex items-center hover:text-blue-400 transition"
              onClick={() => setIsOpen(false)}
            >
              Cart
              {cart?.totalItems > 0 && (
                <span className="ml-2 inline-flex min-w-5 items-center justify-center rounded-full bg-blue-500 px-1.5 py-0.5 text-xs font-semibold text-white">
                  {cart.totalItems}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  to="/profile"
                  className="hover:text-blue-400 transition"
                  onClick={() => setIsOpen(false)}
                >
                  {user?.name}
                </Link>
                <button
                  type="button"
                  className="text-left hover:text-blue-400 transition"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hover:text-blue-400 transition"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="hover:text-blue-400 transition"
                  onClick={() => setIsOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
