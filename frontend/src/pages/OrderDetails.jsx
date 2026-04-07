import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrderById } from "../features/orders/orderSlice";

const OrderDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedOrder, isLoading, error } = useSelector(
    (state) => state.orders,
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchOrderById(id));
    }
  }, [dispatch, id]);

  if (isLoading) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-8">
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <p className="text-gray-600">Loading order details...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-8">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-red-700">{error}</p>
          <Link
            to="/orders"
            className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Back to My Orders
          </Link>
        </div>
      </section>
    );
  }

  if (!selectedOrder) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-8">
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <p className="text-gray-700">Order not found.</p>
          <Link
            to="/orders"
            className="mt-4 inline-flex rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Back to My Orders
          </Link>
        </div>
      </section>
    );
  }

  const { shippingAddress } = selectedOrder;

  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Order Details</h1>
        <Link
          to="/orders"
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
        >
          Back to My Orders
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">
              Order Information
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Order ID
                </p>
                <p className="font-semibold text-gray-900">
                  {selectedOrder._id}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Created Date
                </p>
                <p className="font-medium text-gray-900">
                  {new Date(selectedOrder.createdAt).toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Payment Method
                </p>
                <p className="font-medium text-gray-900">
                  {selectedOrder.paymentMethod}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Payment Status
                </p>
                <p className="font-medium text-gray-900">
                  {selectedOrder.paymentStatus}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Order Status
                </p>
                <p className="font-medium text-gray-900">
                  {selectedOrder.orderStatus}
                </p>
              </div>
            </div>
          </article>

          <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">Items</h2>
            <div className="space-y-3">
              {selectedOrder.items.map((item, index) => (
                <div
                  key={`${item.book}-${index}`}
                  className="rounded-lg border border-gray-100 p-4"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">
                        {item.titleSnapshot}
                      </p>
                      <p className="text-sm text-gray-600">
                        ₹{Number(item.priceSnapshot).toFixed(2)} ×{" "}
                        {item.quantity}
                      </p>
                    </div>
                    <p className="text-lg font-bold text-gray-900">
                      ₹{Number(item.priceSnapshot * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>

        <aside className="space-y-6">
          <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-gray-900">
              Shipping Address
            </h2>
            <div className="space-y-1 text-sm text-gray-700">
              <p className="font-semibold text-gray-900">
                {shippingAddress?.fullName}
              </p>
              <p>{shippingAddress?.addressLine1}</p>
              <p>
                {shippingAddress?.city}, {shippingAddress?.state}
              </p>
              <p>
                {shippingAddress?.postalCode}, {shippingAddress?.country}
              </p>
            </div>
          </article>

          <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-3 text-xl font-semibold text-gray-900">Total</h2>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Order Total</span>
              <span className="text-2xl font-bold text-gray-900">
                ₹{Number(selectedOrder.totalAmount).toFixed(2)}
              </span>
            </div>
          </article>
        </aside>
      </div>
    </section>
  );
};

export default OrderDetails;
