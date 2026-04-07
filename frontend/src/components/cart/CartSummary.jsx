import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../../features/cart/cartSlice";

const CartSummary = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cart, isLoading } = useSelector((state) => state.cart);

  return (
    <aside className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-900">Order Summary</h2>

      <div className="mt-4 space-y-3 text-sm">
        <div className="flex items-center justify-between text-gray-700">
          <span>Total Items</span>
          <span className="font-semibold text-gray-900">{cart.totalItems}</span>
        </div>

        <div className="flex items-center justify-between text-gray-700">
          <span>Subtotal</span>
          <span className="font-semibold text-gray-900">
            ₹{Number(cart.subtotal).toFixed(2)}
          </span>
        </div>

        <div className="flex items-center justify-between text-gray-700">
          <span>Shipping</span>
          <span className="font-semibold text-green-600">Free shipping</span>
        </div>
      </div>

      <div className="mt-4 border-t border-gray-200 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-base font-semibold text-gray-900">Total</span>
          <span className="text-xl font-bold text-gray-900">
            ₹{Number(cart.subtotal).toFixed(2)}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => navigate("/checkout")}
        className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Proceed to Checkout
      </button>

      <button
        type="button"
        onClick={() => dispatch(clearCart())}
        disabled={isLoading || cart.items.length === 0}
        className="mt-3 w-full rounded-lg border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Clear Cart
      </button>
    </aside>
  );
};

export default CartSummary;
