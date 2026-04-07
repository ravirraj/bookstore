import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCart } from "../features/cart/cartSlice";
import {
  checkoutOrder,
  resetCheckoutState,
} from "../features/orders/orderSlice";

const initialForm = {
  fullName: "",
  addressLine1: "",
  city: "",
  state: "",
  postalCode: "",
  country: "India",
  paymentMethod: "FAKE_CARD",
};

const Checkout = () => {
  const { id: orderId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { cart, isLoading: cartLoading } = useSelector((state) => state.cart);
  const {
    selectedOrder,
    isLoading: orderLoading,
    error,
    checkoutSuccess,
  } = useSelector((state) => state.orders);

  const [formData, setFormData] = useState(initialForm);

  const isOrderSuccessView = Boolean(orderId);

  useEffect(() => {
    if (!isOrderSuccessView) {
      dispatch(fetchCart());
      dispatch(resetCheckoutState());
    }
  }, [dispatch, isOrderSuccessView]);

  const canSubmit = useMemo(() => {
    const {
      fullName,
      addressLine1,
      city,
      state,
      postalCode,
      country,
      paymentMethod,
    } = formData;

    return (
      fullName.trim() &&
      addressLine1.trim() &&
      city.trim() &&
      state.trim() &&
      postalCode.trim() &&
      country.trim() &&
      paymentMethod.trim() &&
      cart.items.length > 0
    );
  }, [formData, cart.items.length]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      paymentMethod: formData.paymentMethod,
      shippingAddress: {
        fullName: formData.fullName,
        addressLine1: formData.addressLine1,
        city: formData.city,
        state: formData.state,
        postalCode: formData.postalCode,
        country: formData.country,
      },
    };

    try {
      const order = await dispatch(checkoutOrder(payload)).unwrap();
      await dispatch(fetchCart());
      navigate(`/orders/${order._id}`, { replace: true });
    } catch {
      // error handled by slice state
    }
  };

  if (isOrderSuccessView) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-10">
        <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center">
          <h1 className="text-2xl font-bold text-green-800">
            Order placed successfully
          </h1>
          <p className="mt-2 text-sm text-green-700">Order ID: {orderId}</p>
          {selectedOrder && checkoutSuccess && (
            <p className="mt-2 text-sm text-green-700">
              Total Paid: ₹{Number(selectedOrder.totalAmount || 0).toFixed(2)}
            </p>
          )}
          <div className="mt-6 flex justify-center gap-3">
            <Link
              to="/books"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Continue Shopping
            </Link>
            <Link
              to="/cart"
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
            >
              View Cart
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (!cartLoading && cart.items.length === 0) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-10">
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-gray-900">
            Your cart is empty
          </h1>
          <p className="mt-2 text-gray-600">
            Add books to your cart before checkout.
          </p>
          <Link
            to="/cart"
            className="mt-5 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Back to Cart
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold text-gray-900">Checkout</h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm lg:col-span-2"
        >
          <h2 className="text-xl font-semibold text-gray-900">
            Shipping Address
          </h2>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
            required
          />
          <input
            type="text"
            name="addressLine1"
            placeholder="Address Line 1"
            value={formData.addressLine1}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
            required
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              required
            />
            <input
              type="text"
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              required
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              name="postalCode"
              placeholder="Postal Code"
              value={formData.postalCode}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              required
            />
            <input
              type="text"
              name="country"
              placeholder="Country"
              value={formData.country}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label
              className="mb-1 block text-sm font-semibold text-gray-700"
              htmlFor="paymentMethod"
            >
              Payment Method
            </label>
            <select
              id="paymentMethod"
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
            >
              <option value="FAKE_CARD">FAKE_CARD</option>
              <option value="CASH_ON_DELIVERY">CASH_ON_DELIVERY</option>
            </select>
          </div>

          {error && (
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={!canSubmit || orderLoading}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {orderLoading ? "Placing Order..." : "Place Order"}
          </button>
        </form>

        <aside className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900">Order Summary</h2>
          <div className="mt-4 space-y-2 text-sm text-gray-700">
            <div className="flex items-center justify-between">
              <span>Total Items</span>
              <span className="font-semibold text-gray-900">
                {cart.totalItems}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-gray-900">
                ₹{Number(cart.subtotal).toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <span className="font-semibold text-green-600">
                Free shipping
              </span>
            </div>
          </div>
          <div className="mt-4 border-t border-gray-200 pt-4">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="text-xl font-bold text-gray-900">
                ₹{Number(cart.subtotal).toFixed(2)}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Checkout;
