"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaLongArrowAltRight, FaStar } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";

import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { fetchProducts } from "../../redux/productsSlice";

const SKELETON_COUNT = 8;

export default function AllProducts() {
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
    <section className="mx-auto mt-12 w-full max-w-7xl px-4 pb-12 sm:mt-16 sm:px-6 sm:pb-16 lg:px-8">
      {/* Section Header */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight text-[#1F2937] sm:text-3xl lg:text-4xl dark:text-white">
          Featured Products
        </h2>

        <Link
          href="/products"
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-blue-700 transition-colors hover:text-blue-800 hover:underline sm:text-base lg:text-lg dark:text-blue-400 dark:hover:text-blue-300"
        >
          View All
          <FaLongArrowAltRight
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* Loading Skeletons */}
      {loading && (
        <div
          aria-label="Loading featured products"
          className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
        >
          {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="h-48 w-full animate-pulse bg-gray-200 sm:h-52 dark:bg-gray-800" />
              <div className="p-4">
                <div className="h-5 w-3/4 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
                <div className="mt-2 h-4 w-1/3 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
                <div className="mt-5 flex items-center justify-between">
                  <div className="h-6 w-20 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
                  <div className="size-10 animate-pulse rounded-xl bg-gray-200 dark:bg-gray-800" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Error State with Retry */}
      {!loading && error && (
        <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center sm:mt-10 dark:border-red-900/60 dark:bg-red-950/30">
          <p className="text-base font-medium text-red-600 dark:text-red-400">
            Unable to load featured products.
          </p>
          <button
            type="button"
            onClick={() => dispatch(fetchProducts())}
            className="mt-4 cursor-pointer rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Products Grid */}
      {!loading && !error && featuredProducts.length > 0 && (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <article
              key={product.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
            >
              {/* Image */}
              <Link
                href={`/products/${product.id}`}
                aria-label={`View ${product.title}`}
                className="block overflow-hidden bg-[#f4f3fa] dark:bg-gray-800"
              >
                <div className="relative h-48 w-full sm:h-52">
                  <Image
                    src={product.images?.[0] || product.thumbnail}
                    alt={product.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </Link>

              {/* Details */}
              <div className="flex flex-1 flex-col p-4">
                <Link href={`/products/${product.id}`}>
                  <h3 className="truncate text-base font-bold text-[#1F2937] transition-colors hover:text-blue-600 sm:text-lg dark:text-white dark:hover:text-blue-400">
                    {product.title}
                  </h3>
                </Link>

                {/* Rating */}
                <div className="mt-1.5 inline-flex items-center gap-1.5 text-sm">
                  <FaStar aria-hidden="true" className="text-amber-400" />
                  <span className="font-semibold text-gray-700 dark:text-gray-300">
                    {product.rating.toFixed(1)}
                  </span>
                </div>

                {/* Price & Cart Action */}
                <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                  <p className="text-lg font-bold text-[#1F2937] sm:text-xl dark:text-white">
                    ${product.price.toFixed(2)}
                  </p>

                  <Link
                    href={`/products/${product.id}`}
                    aria-label={`View ${product.title} details`}
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 transition-colors hover:bg-indigo-600 hover:text-white focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:outline-none dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-600 dark:hover:text-white"
                  >
                    <IoCartOutline aria-hidden="true" className="text-xl" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && featuredProducts.length === 0 && (
        <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 px-6 py-10 text-center text-gray-500 sm:mt-10 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
          No featured products available.
        </div>
      )}
    </section>
  );
}
