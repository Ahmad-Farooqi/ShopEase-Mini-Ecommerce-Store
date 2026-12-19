"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useAppSelector } from "../../redux/hooks";

type ProductListProps = {
  initialCategory: string;
};

export default function ProductList({ initialCategory }: ProductListProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const {
    items: products,
    loading,
    error,
  } = useAppSelector((state) => state.products);

  const [search, setSearch] = useState(searchParams.get("search") || "");

  const [category, setCategory] = useState(
    searchParams.get("category") || initialCategory,
  );

  const [sort, setSort] = useState(searchParams.get("sort") || "");

  const updateURL = (
    nextSearch: string,
    nextCategory: string,
    nextSort: string,
  ) => {
    const params = new URLSearchParams(searchParams.toString());

    if (nextSearch.trim()) {
      params.set("search", nextSearch.trim());
    } else {
      params.delete("search");
    }

    if (nextCategory) {
      params.set("category", nextCategory);
    } else {
      params.delete("category");
    }

    if (nextSort) {
      params.set("sort", nextSort);
    } else {
      params.delete("sort");
    }

    const query = params.toString();

    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    setCategory(searchParams.get("category") || "");
    setSort(searchParams.get("sort") || "");
  }, [searchParams]);

  const categories = Array.from(
    new Set(products.map((product) => product.category)),
  ).sort();

  const searchText = search.trim().toLowerCase();

  let filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(searchText) ||
      product.description.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText);

    const matchesCategory = category === "" || product.category === category;

    return matchesSearch && matchesCategory;
  });
  if (sort === "low-high") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sort === "high-low") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  }

  const heading = category
    ? category
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    : "All Products";

  return (
    <main className="min-h-screen bg-gray-100 p-6 text-gray-900 transition-colors duration-300 dark:bg-gray-900 dark:text-white md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#1F2937] dark:text-white">
          {heading}
        </h1>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Explore our collection of products.
        </p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <input
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            const value = e.target.value;
            setSearch(value);
            updateURL(value, category, sort);
          }}
          autoComplete="off"
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 dark:focus:ring-indigo-900"
        />

        <select
          value={category}
          onChange={(e) => {
            const value = e.target.value;
            setCategory(value);
            updateURL(search, value, sort);
          }}
          className="w-full cursor-pointer rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus:ring-indigo-900"
        >
          <option value="">All Categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item
                .split("-")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ")}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => {
            const value = e.target.value;
            setSort(value);
            updateURL(search, category, value);
          }}
          className="w-full cursor-pointer rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus:ring-indigo-900"
        >
          <option value="">Sort By Price</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>

      {loading && (
        <p className="py-10 text-center font-medium text-gray-600 dark:text-gray-300">
          Loading products...
        </p>
      )}

      {!loading && error && (
        <p className="text-center font-medium text-red-500 dark:text-red-400">
          {error}
        </p>
      )}

      {!loading && !error && (
        <p className="mb-5 text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredProducts.length} products
        </p>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <Link
              href={`/products/${product.id}`}
              key={product.id}
              className="w-full overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800"
            >
              <div className="relative h-52 w-full bg-[#f4f3fa] dark:bg-gray-700">
                <Image
                  src={product.images?.[0] || product.thumbnail}
                  alt={product.title}
                  fill
                  unoptimized
                  className="object-contain p-3 transition duration-300 hover:scale-105"
                />
              </div>

              <div className="p-4">
                <h2 className="truncate text-lg font-semibold text-[#1F2937] dark:text-white">
                  {product.title}
                </h2>

                <p className="mt-1 line-clamp-2 text-sm text-gray-500 dark:text-gray-300">
                  {product.description}
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
                    ${product.price.toFixed(2)}
                  </p>

                  <p className="text-sm font-semibold text-yellow-600 dark:text-yellow-400">
                    ★ {product.rating}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {!loading && !error && filteredProducts.length === 0 && (
        <div className="py-16 text-center">
          <h2 className="text-xl font-semibold text-gray-700 dark:text-white">
            No products found!
          </h2>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Try another search or category.
          </p>

          <button
            onClick={() => {
              setSearch("");
              setCategory("");
              setSort("");
              updateURL("", "", "");
            }}
            className="mt-5 cursor-pointer rounded-lg bg-indigo-600 px-5 py-2 text-white transition hover:bg-indigo-700 active:scale-95"
          >
            Clear Filters
          </button>
        </div>
      )}
    </main>
  );
}
