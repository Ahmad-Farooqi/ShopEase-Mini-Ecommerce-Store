"use client";

import Image from "next/image";
import Link from "next/link";
import {
  selectCartItems,
  selectCartTotalPrice,
} from "../../redux/cartSelectors";
import { useAppSelector, useAppDispatch } from "../../redux/hooks";
import { removeFromCart, updateQuantity } from "../../redux/cartSlice";

export default function CartPage() {
  const dispatch = useAppDispatch();

  const cartItems = useAppSelector(selectCartItems);
  const totalPrice = useAppSelector(selectCartTotalPrice);

  if (cartItems.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-white px-5 text-center dark:bg-gray-900">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Your Cart is Empty
        </h1>

        <p className="text-gray-500 dark:text-gray-400">
          Looks like you haven't added anything yet.
        </p>

        <Link
          href="/products"
          className="cursor-pointer rounded-lg bg-indigo-600 px-6 py-3 text-white transition hover:bg-indigo-700"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-screen max-w-6xl bg-white px-6 py-10 text-gray-900 transition-colors duration-300 dark:bg-gray-900 dark:text-white">
      <h1 className="mb-8 text-3xl font-bold text-gray-800 dark:text-white">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 transition-colors duration-300 dark:border-gray-700 dark:bg-gray-800 sm:flex-row sm:items-center"
            >
              <div className="relative h-28 w-full shrink-0 rounded-lg bg-gray-100 dark:bg-gray-700 sm:w-28">
                <Image
                  src={item.images?.[0] || item.thumbnail}
                  alt={item.title}
                  fill
                  unoptimized
                  className="object-contain p-2"
                />
              </div>

              <div className="flex-1">
                <h2 className="font-semibold text-gray-800 dark:text-white">
                  {item.title}
                </h2>

                <p className="mt-1 font-bold text-indigo-600 dark:text-indigo-400">
                  ${item.price}
                </p>

                <div className="mt-3 flex items-center gap-3">
                  <button
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: item.quantity - 1,
                        }),
                      )
                    }
                    disabled={item.quantity <= 1}
                    className="cursor-pointer rounded border border-gray-300 px-3 py-1 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600 dark:hover:bg-gray-700"
                  >
                    -
                  </button>

                  <span className="font-medium text-gray-800 dark:text-white">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      dispatch(
                        updateQuantity({
                          id: item.id,
                          quantity: item.quantity + 1,
                        }),
                      )
                    }
                    className="cursor-pointer rounded border border-gray-300 px-3 py-1 transition hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-row items-center justify-between gap-4 sm:flex-col">
                <p className="font-bold text-gray-800 dark:text-white">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="cursor-pointer text-red-500 transition hover:text-red-600 hover:underline dark:text-red-400 dark:hover:text-red-300"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-xl border border-gray-200 bg-gray-50 p-6 transition-colors duration-300 dark:border-gray-700 dark:bg-gray-800">
          <h2 className="mb-5 text-xl font-bold text-gray-800 dark:text-white">
            Order Summary
          </h2>

          <div className="flex justify-between text-gray-600 dark:text-gray-300">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <div className="mt-3 flex justify-between text-gray-600 dark:text-gray-300">
            <span>Shipping</span>
            <span className="text-green-600 dark:text-green-400">Free</span>
          </div>

          <hr className="my-5 border-gray-300 dark:border-gray-600" />

          <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <Link
            href="/checkout"
            className="mt-6 block cursor-pointer rounded-lg bg-indigo-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
