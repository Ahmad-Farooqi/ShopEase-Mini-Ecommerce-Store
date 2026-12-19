"use client";

import Link from "next/link";

import ProtectedRoute from "../components/protected-route";
import { useAppSelector } from "../../redux/hooks";

export default function OrdersPage() {
  const orders = useAppSelector((state) => state.orders.orders);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 px-6 py-12 text-gray-900 transition-colors duration-300 dark:bg-gray-900 dark:text-white">
        <div className="mx-auto max-w-5xl">
          <h1 className="mb-8 text-3xl font-bold text-gray-800 dark:text-white">
            My Orders
          </h1>

          {orders.length === 0 ? (
            <div className="rounded-xl bg-white p-10 text-center shadow-sm transition-colors duration-300 dark:bg-gray-800">
              <h2 className="mb-3 text-2xl font-semibold text-gray-800 dark:text-white">
                No Orders Yet
              </h2>

              <p className="mb-6 text-gray-500 dark:text-gray-400">
                You haven't placed any orders yet.
              </p>

              <Link
                href="/products"
                className="inline-block cursor-pointer rounded-lg bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl bg-white p-6 shadow-sm transition-colors duration-300 dark:bg-gray-800"
                >
                  <div className="mb-5 flex flex-wrap justify-between gap-3 border-b border-gray-200 pb-4 dark:border-gray-700">
                    <div>
                      <h2 className="font-bold text-gray-800 dark:text-white">
                        Order #{order.id}
                      </h2>

                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        {new Date(order.date).toLocaleString()}
                      </p>
                    </div>

                    <span className="h-fit rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700 dark:bg-green-900 dark:text-green-300">
                      Placed
                    </span>
                  </div>

                  <div className="space-y-4">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between gap-4 border-b border-gray-200 pb-3 dark:border-gray-700"
                      >
                        <div>
                          <h3 className="font-medium text-gray-800 dark:text-white">
                            {item.title}
                          </h3>

                          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Quantity: {item.quantity}
                          </p>
                        </div>

                        <p className="font-semibold text-gray-800 dark:text-white">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex justify-between text-lg font-bold text-gray-900 dark:text-white">
                    <span>Order Total</span>

                    <span className="text-blue-600 dark:text-blue-400">
                      ${order.total.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
