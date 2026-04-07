import { useDispatch, useSelector } from "react-redux";
import { removeCartItem, updateCartItem } from "../../features/cart/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.cart);

  const handleIncrease = () => {
    dispatch(
      updateCartItem({
        bookId: item.book._id,
        quantity: item.quantity + 1,
      }),
    );
  };

  const handleDecrease = () => {
    dispatch(
      updateCartItem({
        bookId: item.book._id,
        quantity: item.quantity - 1,
      }),
    );
  };

  const handleRemove = () => {
    dispatch(removeCartItem(item.book._id));
  };

  return (
    <article className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <img
          src={
            item.book.coverImage || "https://placehold.co/160x220?text=No+Image"
          }
          alt={item.book.title}
          className="h-28 w-20 rounded object-cover"
        />

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-lg font-semibold text-gray-900">
            {item.book.title}
          </h3>
          <p className="text-sm text-gray-600">by {item.book.author}</p>
          <p className="mt-1 text-sm font-medium text-gray-800">
            ₹{Number(item.book.price).toFixed(2)} each
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-lg border border-gray-300">
            <button
              type="button"
              onClick={handleDecrease}
              disabled={isLoading}
              className="px-3 py-2 text-lg hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              −
            </button>
            <span className="w-10 text-center text-sm font-semibold text-gray-900">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={handleIncrease}
              disabled={isLoading}
              className="px-3 py-2 text-lg hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            disabled={isLoading}
            className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Remove
          </button>
        </div>
      </div>

      <div className="mt-4 border-t border-gray-100 pt-3 text-right">
        <p className="text-sm text-gray-600">Line Total</p>
        <p className="text-lg font-bold text-gray-900">
          ₹{Number(item.book.price * item.quantity).toFixed(2)}
        </p>
      </div>
    </article>
  );
};

export default CartItem;
