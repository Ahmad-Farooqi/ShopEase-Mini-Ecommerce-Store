import Link from "next/link";
export const dynamic = "force-dynamic";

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

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <main className="m-6">
      <h1 className="mb-10 text-3xl font-bold text-[#1F2937] dark:text-white">
        All Categories
      </h1>

      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/products?category=${encodeURIComponent(category.slug)}`}
            className="rounded-xl bg-gray-100 p-6 text-center font-semibold text-[#1F2937] transition duration-300 hover:bg-indigo-100 hover:shadow-md dark:bg-gray-800 dark:text-white dark:hover:bg-indigo-950"
          >
            {category.name}
          </Link>
        ))}
      </div>
    </main>
  );
}
