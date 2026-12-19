import Link from "next/link";

import { FaLongArrowAltRight } from "react-icons/fa";
import {
  MdFace,
  MdSpa,
  MdChair,
  MdLocalGroceryStore,
  MdHome,
  MdKitchen,
} from "react-icons/md";

type Category = {
  slug: string;
  name: string;
  url: string;
};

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

const categoryIcons = [
  MdFace,
  MdSpa,
  MdChair,
  MdLocalGroceryStore,
  MdHome,
  MdKitchen,
];

const categoryColors = [
  "bg-pink-100 dark:bg-pink-900",
  "bg-purple-100 dark:bg-purple-900",
  "bg-orange-100 dark:bg-orange-900",
  "bg-green-100 dark:bg-green-900",
  "bg-blue-100 dark:bg-blue-900",
  "bg-yellow-100 dark:bg-yellow-900",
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
    <section className="m-4">
      <div className="flex w-full items-center">
        <h2 className="ml-5 text-4xl font-bold text-[#1F2937] dark:text-white">
          Shop By Category
        </h2>

        <Link
          href="/categories"
          className="ml-auto mr-10 flex items-center text-xl text-blue-700 hover:underline dark:text-blue-400"
        >
          View All
          <FaLongArrowAltRight className="ml-1.5" />
        </Link>
      </div>

      <div className="mt-10 ml-4 flex flex-wrap gap-x-16 gap-y-8">
        {categories.slice(0, 6).map((category, index) => {
          const Icon = categoryIcons[index % categoryIcons.length];
          const color = categoryColors[index % categoryColors.length];

          return (
            <Link
              href={`/products?category=${encodeURIComponent(category.slug)}`}
              key={category.slug}
              className="flex w-40 flex-col items-center"
            >
              <div
                className={`${color} flex h-40 w-40 cursor-pointer items-center justify-center rounded-full transition-transform duration-300 hover:scale-105`}
              >
                <Icon className="text-6xl text-[#1F2937] dark:text-white" />
              </div>

              <p className="mt-2 text-center font-bold text-gray-900 dark:text-white">
                {category.name}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
