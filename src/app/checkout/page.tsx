"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import ProtectedRoute from "../components/protected-route";
import { useAuth } from "../context/AuthContext";

import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { clearCart } from "../../redux/cartSlice";
import { addOrder } from "../../redux/ordersSlice";

type FormData = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function CheckoutPage() {
  const { user } = useAuth();

  const dispatch = useAppDispatch();

  const cartItems = useAppSelector((state) => state.cart.items);

  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    fullName: `${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim(),
    email: user?.email ?? "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  const [touched, setTouched] = useState<
    Partial<Record<keyof FormData, boolean>>
  >({});

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const shipping = 0;
  const total = subtotal + shipping;

  const validateForm = (data: FormData): FormErrors => {
    const errors: FormErrors = {};

    if (data.fullName.trim().length < 3) {
      errors.fullName = "Please enter your full name (at least 3 characters).";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }

    const phoneDigits = data.phone.replace(/\D/g, "");

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      errors.phone = "Please enter a valid phone number (10–15 digits).";
    }

    if (data.address.trim().length < 5) {
      errors.address = "Address must contain at least 5 characters.";
    }

    if (data.city.trim().length < 2) {
      errors.city = "Please enter a valid city name.";
    }

    if (data.postalCode.trim().length < 3) {
      errors.postalCode = "Postal code must contain at least 3 characters.";
    }

    return errors;
  };

  const errors = validateForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setTouched({
      fullName: true,
      email: true,
      phone: true,
      address: true,
      city: true,
      postalCode: true,
    });

    if (!isFormValid || cartItems.length === 0) {
      return;
    }

    const newOrder = {
      id: Date.now().toString(),
      items: cartItems,
      total,
      date: new Date().toISOString(),
    };

    dispatch(addOrder(newOrder));
    dispatch(clearCart());

    setOrderPlaced(true);
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 outline-none transition focus:border-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400";

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 px-6 py-12 text-gray-900 transition-colors duration-300 dark:bg-gray-900 dark:text-white">
        {orderPlaced ? (
          <div className="mx-auto max-w-xl rounded-xl bg-white p-10 text-center shadow-md dark:bg-gray-800">
            <h1 className="mb-4 text-3xl font-bold text-green-600 dark:text-green-400">
              Order Placed Successfully!
            </h1>

            <p className="mb-6 text-gray-600 dark:text-gray-300">
              Thank you for shopping with ShopEase. Your order has been placed.
            </p>

            <Link
              href="/orders"
              className="inline-block cursor-pointer rounded-lg bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"
            >
              View My Orders
            </Link>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-xl bg-white p-10 text-center shadow-md dark:bg-gray-800">
            <h1 className="mb-4 text-2xl font-bold text-gray-800 dark:text-white">
              Your Cart is Empty
            </h1>

            <p className="mb-6 text-gray-600 dark:text-gray-300">
              Please add some products before checkout.
            </p>

            <Link
              href="/products"
              className="inline-block cursor-pointer rounded-lg bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <h1 className="mb-10 text-3xl font-bold text-gray-800 dark:text-white">
              Checkout
            </h1>

            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 md:grid-cols-2">
              <div className="rounded-xl bg-white p-8 shadow-sm dark:bg-gray-800">
                <h2 className="mb-6 text-xl font-bold text-gray-800 dark:text-white">
                  Delivery Information
                </h2>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label className="mb-2 block font-medium text-gray-700 dark:text-gray-200">
                      Full Name
                    </label>

                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      onBlur={() =>
                        setTouched((prev) => ({ ...prev, fullName: true }))
                      }
                      className={inputClass}
                      placeholder="Enter your full name"
                    />

                    {touched.fullName && errors.fullName && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block font-medium text-gray-700 dark:text-gray-200">
                      Email Address
                    </label>

                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      onBlur={() =>
                        setTouched((prev) => ({ ...prev, email: true }))
                      }
                      className={inputClass}
                      placeholder="Enter your email"
                    />

                    {touched.email && errors.email && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block font-medium text-gray-700 dark:text-gray-200">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      onBlur={() =>
                        setTouched((prev) => ({ ...prev, phone: true }))
                      }
                      className={inputClass}
                      placeholder="Enter your phone number"
                    />

                    {touched.phone && errors.phone && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block font-medium text-gray-700 dark:text-gray-200">
                      Delivery Address
                    </label>

                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => handleChange("address", e.target.value)}
                      onBlur={() =>
                        setTouched((prev) => ({ ...prev, address: true }))
                      }
                      className={inputClass}
                      placeholder="Enter your address"
                    />

                    {touched.address && errors.address && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block font-medium text-gray-700 dark:text-gray-200">
                      City
                    </label>

                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      onBlur={() =>
                        setTouched((prev) => ({ ...prev, city: true }))
                      }
                      className={inputClass}
                      placeholder="Enter your city"
                    />

                    {touched.city && errors.city && (
                      <p className="mt-1 text-sm text-red-500">{errors.city}</p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block font-medium text-gray-700 dark:text-gray-200">
                      Postal Code
                    </label>

                    <input
                      type="text"
                      value={formData.postalCode}
                      onChange={(e) =>
                        handleChange("postalCode", e.target.value)
                      }
                      onBlur={() =>
                        setTouched((prev) => ({ ...prev, postalCode: true }))
                      }
                      className={inputClass}
                      placeholder="Enter postal code"
                    />

                    {touched.postalCode && errors.postalCode && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.postalCode}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={!isFormValid}
                    className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-gray-400 disabled:hover:bg-gray-400 dark:bg-blue-500 dark:hover:bg-blue-600 dark:disabled:bg-gray-600"
                  >
                    Place Order
                  </button>
                </form>
              </div>

              <div className="h-fit rounded-xl bg-white p-8 shadow-sm dark:bg-gray-800">
                <h2 className="mb-6 text-xl font-bold text-gray-800 dark:text-white">
                  Order Summary
                </h2>

                <div className="mb-6 space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex justify-between gap-4 border-b border-gray-200 pb-3 dark:border-gray-700"
                    >
                      <div>
                        <p className="font-medium text-gray-800 dark:text-white">
                          {item.title}
                        </p>

                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="font-semibold text-gray-800 dark:text-white">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-gray-600 dark:text-gray-300">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-gray-600 dark:text-gray-300">
                    <span>Shipping</span>
                    <span className="text-green-600 dark:text-green-400">
                      Free
                    </span>
                  </div>

                  <div className="flex justify-between border-t border-gray-200 pt-4 text-lg font-bold text-gray-900 dark:border-gray-600 dark:text-white">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </ProtectedRoute>
  );
}
