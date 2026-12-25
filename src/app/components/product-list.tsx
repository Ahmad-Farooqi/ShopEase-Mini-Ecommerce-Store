"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useAppSelector } from "../../redux/hooks";

type ProductListProps = {
  initialCategory: string;
};

const formatCategory = (value: string) =>
  value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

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
    searchParams.get("category") ?? initialCategory,
  );

  const [sort, setSort] = useState(searchParams.get("sort") || "");

  const searchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const userClearedCategoryRef = useRef(false);
  const prevInitialCategoryRef = useRef(initialCategory);

  const cancelPendingSearchSync = () => {
    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
      searchTimerRef.current = null;
    }
  };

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
    if (prevInitialCategoryRef.current !== initialCategory) {
      prevInitialCategoryRef.current = initialCategory;
      userClearedCategoryRef.current = false;
    }

    const urlSearch = searchParams.get("search") || "";
    const urlCategory = searchParams.get("category");
    const urlSort = searchParams.get("sort") || "";

    if (!searchTimerRef.current) {
      setSearch(urlSearch);
    }

    if (urlCategory !== null) {
      userClearedCategoryRef.current = false;
      setCategory(urlCategory);
    } else if (!userClearedCategoryRef.current) {
      setCategory(initialCategory);
    } else {
      setCategory("");
    }

    setSort(urlSort);
  }, [searchParams, initialCategory]);

  useEffect(() => {
    return () => {
      if (searchTimerRef.current) {
        clearTimeout(searchTimerRef.current);
        searchTimerRef.current = null;
      }
    };
  }, []);

  const categories = useMemo(
    () =>
      Array.from(
        new Set(products.map((product) => product.category).filter(Boolean)),
      ).sort(),
    [products],
  );

  const filteredProducts = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    const matched = products.filter((product) => {
      const matchesSearch =
        !searchText ||
        product.title.toLowerCase().includes(searchText) ||
        product.description.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText);

      const matchesCategory = category === "" || product.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low-high") {
      return [...matched].sort((a, b) => a.price - b.price);
    }

    if (sort === "high-low") {
      return [...matched].sort((a, b) => b.price - a.price);
    }

    return matched;
  }, [products, search, category, sort]);

  const heading = category ? formatCategory(category) : "All Products";
  const hasActiveFilters = Boolean(search.trim() || category || sort);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    cancelPendingSearchSync();
    searchTimerRef.current = setTimeout(() => {
      searchTimerRef.current = null;
      updateURL(value, category, sort);
    }, 200);
  };

  const handleClearSearch = () => {
    cancelPendingSearchSync();
    setSearch("");
    updateURL("", category, sort);
  };

  const handleCategoryChange = (value: string) => {
    cancelPendingSearchSync();
    userClearedCategoryRef.current = value === "";
    setCategory(value);
    updateURL(search, value, sort);
  };

  const handleSortChange = (value: string) => {
    cancelPendingSearchSync();
    setSort(value);
    updateURL(search, category, value);
  };

  const handleResetFilters = () => {
    cancelPendingSearchSync();
    userClearedCategoryRef.current = true;
    setSearch("");
    setCategory("");
    setSort("");
    updateURL("", "", "");
  };

  const sortLabel =
    sort === "low-high"
      ? "Price: Low to High"
      : sort === "high-low"
        ? "Price: High to Low"
        : "";

  return (
    <main className="min-h-screen bg-linear-to-b from-gray-50 via-gray-100/80 to-gray-100 px-4 py-6 text-gray-900 transition-colors duration-300 dark:from-gray-950 dark:via-gray-900 dark:to-gray-900 dark:text-white sm:px-6 md:px-8 md:py-10 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
              {category ? "Filtered Category" : "Catalog"}
            </span>

            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-[#1F2937] dark:text-white sm:text-3xl lg:text-4xl">
              {heading}
            </h1>

            <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400 sm:text-base">
              Explore our curated collection of products.
            </p>
          </div>

          {!loading && !error && (
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-medium text-gray-600 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-indigo-500" />
              <span>
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1 ? "product" : "products"}
                {hasActiveFilters && products.length > 0
                  ? ` of ${products.length}`
                  : ""}
              </span>
            </div>
          )}
        </header>

        <section
          aria-label="Product filters"
          className="mb-6 rounded-2xl border border-gray-200/80 bg-white/90 p-3 shadow-sm backdrop-blur-sm dark:border-gray-700/80 dark:bg-gray-800/90 sm:mb-8 sm:p-4"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
            <div className="relative sm:col-span-2 lg:col-span-6">
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z"
                />
              </svg>

              <input
                type="search"
                aria-label="Search products"
                placeholder="Search products, descriptions, or categories..."
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
                autoComplete="off"
                className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-10 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 dark:border-gray-600 dark:bg-gray-900/60 dark:text-white dark:placeholder:text-gray-500 dark:hover:border-gray-500 dark:focus:bg-gray-900 dark:focus:ring-indigo-900/60 sm:py-3"
              />

              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={handleClearSearch}
                  className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-200 hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-gray-200"
                >
                  <svg
                    aria-hidden="true"
                    className="h-3.5 w-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18 18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}
            </div>

            <div className="relative lg:col-span-3">
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M7 12h10m-7 6h4"
                />
              </svg>

              <select
                aria-label="Filter by category"
                value={category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full cursor-pointer appearance-none rounded-xl border border-gray-200 bg-gray-50/70 px-10 py-2.5 text-sm text-gray-900 outline-none transition hover:border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 dark:border-gray-600 dark:bg-gray-900/60 dark:text-white dark:hover:border-gray-500 dark:focus:bg-gray-900 dark:focus:ring-indigo-900/60 sm:py-3"
              >
                <option value="">All Categories</option>

                {categories.map((item) => (
                  <option key={item} value={item}>
                    {formatCategory(item)}
                  </option>
                ))}
              </select>

              <svg
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19 9-7 7-7-7"
                />
              </svg>
            </div>

            <div className="relative lg:col-span-3">
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 7h11M3 12h7m-7 5h4m11-10v10m0 0-3-3m3 3 3-3"
                />
              </svg>

              <select
                aria-label="Sort products by price"
                value={sort}
                onChange={(e) => handleSortChange(e.target.value)}
                className="w-full cursor-pointer appearance-none rounded-xl border border-gray-200 bg-gray-50/70 px-10 py-2.5 text-sm text-gray-900 outline-none transition hover:border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 dark:border-gray-600 dark:bg-gray-900/60 dark:text-white dark:hover:border-gray-500 dark:focus:bg-gray-900 dark:focus:ring-indigo-900/60 sm:py-3"
              >
                <option value="">Sort By Price</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
              </select>

              <svg
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19 9-7 7-7-7"
                />
              </svg>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-gray-100 pt-3 dark:border-gray-700/70">
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                Active:
              </span>

              {search.trim() && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25"
                >
                  <span>&ldquo;{search.trim()}&rdquo;</span>
                  <span aria-hidden="true">×</span>
                </button>
              )}

              {category && (
                <button
                  type="button"
                  onClick={() => handleCategoryChange("")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25"
                >
                  <span>{formatCategory(category)}</span>
                  <span aria-hidden="true">×</span>
                </button>
              )}

              {sortLabel && (
                <button
                  type="button"
                  onClick={() => handleSortChange("")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300 dark:hover:bg-indigo-500/25"
                >
                  <span>{sortLabel}</span>
                  <span aria-hidden="true">×</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleResetFilters}
                className="ml-auto cursor-pointer text-xs font-semibold text-gray-500 underline-offset-2 transition hover:text-indigo-600 hover:underline dark:text-gray-400 dark:hover:text-indigo-400"
              >
                Clear all
              </button>
            </div>
          )}
        </section>

        {loading && (
          <div
            aria-label="Loading products"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4"
          >
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white dark:border-gray-700/80 dark:bg-gray-800"
              >
                <div className="aspect-4/3 w-full animate-pulse bg-gray-200 dark:bg-gray-700" />
                <div className="space-y-3 p-4 sm:p-5">
                  <div className="h-5 w-3/4 animate-pulse rounded-md bg-gray-200 dark:bg-gray-700" />
                  <div className="space-y-2">
                    <div className="h-3.5 w-full animate-pulse rounded bg-gray-100 dark:bg-gray-700/70" />
                    <div className="h-3.5 w-2/3 animate-pulse rounded bg-gray-100 dark:bg-gray-700/70" />
                  </div>
                  <div className="flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-700/70">
                    <div className="h-6 w-20 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
                    <div className="h-6 w-12 animate-pulse rounded-full bg-gray-100 dark:bg-gray-700/70" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div
            role="alert"
            className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-red-50/90 p-6 text-center dark:border-red-500/30 dark:bg-red-500/10"
          >
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400">
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"
                />
              </svg>
            </div>
            <h2 className="text-base font-semibold text-red-800 dark:text-red-300">
              Could not load products
            </h2>
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          </div>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product) => {
              const imageSrc = product.images?.[0] || product.thumbnail;
              const ratingLabel =
                typeof product.rating === "number"
                  ? product.rating.toFixed(1)
                  : product.rating;

              return (
                <Link
                  href={`/products/${product.id}`}
                  key={product.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-gray-700/80 dark:bg-gray-800 dark:hover:border-indigo-500/40 dark:hover:shadow-black/30"
                >
                  <div className="relative aspect-4/3 w-full overflow-hidden bg-linear-to-br from-[#f4f3fa] to-indigo-50/40 dark:from-gray-700/80 dark:to-gray-800">
                    {product.category && (
                      <span className="absolute left-3 top-3 z-10 rounded-full bg-white/85 px-2.5 py-0.5 text-[11px] font-semibold text-gray-700 shadow-sm backdrop-blur-md dark:bg-gray-900/75 dark:text-gray-200">
                        {formatCategory(product.category)}
                      </span>
                    )}

                    {imageSrc ? (
                      <Image
                        src={imageSrc}
                        alt={product.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        unoptimized
                        className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-gray-300 dark:text-gray-500">
                        <svg
                          aria-hidden="true"
                          className="h-12 w-12"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={1.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Z"
                          />
                        </svg>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h2 className="truncate text-base font-semibold text-[#1F2937] transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400 sm:text-lg">
                      {product.title}
                    </h2>

                    <p className="mb-4 mt-1.5 line-clamp-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                      {product.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4 dark:border-gray-700/70">
                      <p className="text-lg font-bold tracking-tight text-indigo-600 dark:text-indigo-400">
                        ${product.price.toFixed(2)}
                      </p>

                      <span
                        aria-label={`Rated ${ratingLabel} out of 5`}
                        className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                      >
                        <svg
                          aria-hidden="true"
                          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 0 0-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 0 0-1.175 0l-3.367 2.447c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 0 0-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.957Z" />
                        </svg>
                        <span>{ratingLabel}</span>
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white/70 px-6 py-16 text-center dark:border-gray-700 dark:bg-gray-800/50">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50 text-indigo-500 dark:bg-indigo-500/15 dark:text-indigo-400">
              <svg
                aria-hidden="true"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z"
                />
              </svg>
            </div>

            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
              No products found!
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500 dark:text-gray-400">
              We couldn&apos;t find any products matching your current filters.
              Try another search term or category.
            </p>

            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-6 cursor-pointer rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 active:scale-95 dark:focus-visible:ring-offset-gray-900"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
