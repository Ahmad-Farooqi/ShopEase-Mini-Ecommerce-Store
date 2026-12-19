"use client";

import { useEffect } from "react";
import { FaLongArrowAltRight } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { fetchProducts } from "../../redux/productsSlice";

function AllProducts() {
  const dispatch = useAppDispatch();

  const {
    items: products,
    loading,
    error,
  } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (products.length === 0 && !loading && !error) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length, loading, error]);

  const featuredProducts = products.slice(0, 8);

  return (
    <div className="m-4 mt-10">
      <div className="flex items-center text-[#1F2937] dark:text-white">
        <p className="ml-5 text-3xl font-bold md:text-4xl">Featured Products</p>

        <Link
          href="/products"
          className="ml-auto mr-5 flex items-center text-blue-700 hover:underline dark:text-blue-400 md:mr-10 md:text-xl"
        >
          View All
          <FaLongArrowAltRight className="ml-1.5" />
        </Link>
      </div>

      {loading && (
        <p className="mt-10 text-center text-gray-500 dark:text-gray-400">
          Loading featured products...
        </p>
      )}

      {!loading && error && (
        <p className="mt-10 text-center text-red-500 dark:text-red-400">
          Unable to load featured products.
        </p>
      )}

      {!loading && !error && featuredProducts.length > 0 && (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-900"
            >
              <Link href={`/products/${product.id}`}>
                <div className="relative h-44 w-full bg-[#f4f3fa] dark:bg-gray-800">
                  <Image
                    src={product.images?.[0] || product.thumbnail}
                    alt={product.title}
                    fill
                    unoptimized
                    className="object-contain p-3"
                  />
                </div>
              </Link>
              <div className="p-3">
                <Link href={`/products/${product.id}`}>
                  <h2 className="truncate text-lg font-bold text-[#1F2937] dark:text-white">
                    {product.title}
                  </h2>
                </Link>

                <p className="mt-1 text-xl font-bold text-[#1F2937] dark:text-white">
                  ${product.price.toFixed(2)}
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl text-orange-400">★</span>
                    <span className="font-semibold text-orange-500">
                      {product.rating}
                    </span>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="23"
                      height="23"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="9" cy="21" r="1" />
                      <circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && featuredProducts.length === 0 && (
        <p className="mt-10 text-center text-gray-500 dark:text-gray-400">
          No featured products available.
        </p>
      )}
    </div>
  );
}

export default AllProducts;
