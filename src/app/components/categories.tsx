// components/AllCategories.tsx
import Link from "next/link";
import type { IconType } from "react-icons";
import { FaLongArrowAltRight } from "react-icons/fa";
import {
  MdFace,
  MdSpa,
  MdChair,
  MdLocalGroceryStore,
  MdHome,
  MdKitchen,
} from "react-icons/md";

interface Category {
  slug: string;
  name: string;
  url: string;
}

const fallbackCategories: Category[] = [
  { slug: "beauty", name: "Beauty", url: "" },
  { slug: "fragrances", name: "Fragrances", url: "" },
  { slug: "furniture", name: "Furniture", url: "" },
  { slug: "groceries", name: "Groceries", url: "" },
  { slug: "home-decoration", name: "Home Decoration", url: "" },
  { slug: "kitchen-accessories", name: "Kitchen Accessories", url: "" },
  { slug: "laptops", name: "Laptops", url: "" },
  { slug: "mens-shirts", name: "Mens Shirts", url: "" },
  { slug: "mens-shoes", name: "Mens Shoes", url: "" },
  { slug: "mobile-accessories", name: "Mobile Accessories", url: "" },
  { slug: "motorcycle", name: "Motorcycle", url: "" },
  { slug: "skin-care", name: "Skin Care", url: "" },
  { slug: "smartphones", name: "Smartphones", url: "" },
  { slug: "sports-accessories", name: "Sports Accessories", url: "" },
  { slug: "sunglasses", name: "Sunglasses", url: "" },
  { slug: "tablets", name: "Tablets", url: "" },
  { slug: "tops", name: "Tops", url: "" },
  { slug: "vehicle", name: "Vehicle", url: "" },
  { slug: "womens-bags", name: "Womens Bags", url: "" },
  { slug: "womens-dresses", name: "Womens Dresses", url: "" },
  { slug: "womens-jewellery", name: "Womens Jewellery", url: "" },
  { slug: "womens-shoes", name: "Womens Shoes", url: "" },
  { slug: "womens-watches", name: "Womens Watches", url: "" },
];

const categoryIcons: IconType[] = [
  MdFace,
  MdSpa,
  MdChair,
  MdLocalGroceryStore,
  MdHome,
  MdKitchen,
];

const categoryStyles: string[] = [
  "bg-pink-100 text-pink-700 dark:bg-pink-900/50 dark:text-pink-300",
  "bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300",
  "bg-orange-100 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300",
  "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300",
  "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
  "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300",
];

async function getCategories(): Promise<Category[]> {
  try {
    const response = await fetch("https://dummyjson.com/products/categories", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }

    return await response.json();
  } catch (error) {
    console.error("Category API error:", error);
    return fallbackCategories;
  }
}

export default async function AllCategories() {
  const categories = await getCategories();

  return (
    <section className="mx-auto mt-12 w-full max-w-7xl px-4 sm:mt-16 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight text-[#1F2937] sm:text-3xl lg:text-4xl dark:text-white">
          Shop By Category
        </h2>

        <Link
          href="/categories"
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold whitespace-nowrap text-blue-700 transition-colors hover:text-blue-800 hover:underline sm:text-base lg:text-lg dark:text-blue-400 dark:hover:text-blue-300"
        >
          View All
          <FaLongArrowAltRight
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      </div>

      {/* Category Grid */}
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:mt-10 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-6 lg:gap-x-5 xl:gap-x-8">
        {categories.slice(0, 6).map((category, index) => {
          const Icon = categoryIcons[index % categoryIcons.length];
          const colorStyle = categoryStyles[index % categoryStyles.length];

          return (
            <Link
              key={category.slug}
              href={`/products?category=${encodeURIComponent(category.slug)}`}
              className="group flex flex-col items-center rounded-2xl p-2 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
            >
              <div
                className={`${colorStyle} flex size-24 items-center justify-center rounded-full shadow-sm ring ring-black/5 transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-105 group-hover:shadow-md sm:size-28 md:size-32 lg:size-28 xl:size-36 dark:ring-white/10`}
              >
                <Icon
                  aria-hidden="true"
                  className="text-4xl transition-transform duration-300 group-hover:scale-110 sm:text-5xl lg:text-4xl xl:text-5xl"
                />
              </div>

              <p className="mt-3 text-center text-sm font-semibold text-[#1F2937] transition-colors group-hover:text-blue-600 sm:text-base dark:text-gray-100 dark:group-hover:text-blue-400">
                {category.name}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
