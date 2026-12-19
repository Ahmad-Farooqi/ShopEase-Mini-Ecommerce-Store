import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "../../components/product-gallery";
import AddToCartButton from "../../components/add-to-cart-button";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  stock: number;
  brand?: string;
  category: string;
  thumbnail: string;
  images: string[];
};

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function getProduct(id: string): Promise<Product | null> {
  try {
    const response = await fetch(
      `https://dummyjson.com/products/${encodeURIComponent(id)}`,
      {
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Product fetching error:", error);
    return null;
  }
}

export default async function ProductDetailsPage({ params }: ProductPageProps) {
  const { id } = await params;

  if (!/^[1-9]\d*$/.test(id)) {
    notFound();
  }

  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  const productImages =
    product.images?.length > 0 ? product.images : [product.thumbnail];

  return (
    <main className="min-h-screen bg-gray-100 px-5 py-10 text-gray-900 transition-colors duration-300 dark:bg-gray-900 dark:text-white md:px-12">
      <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
        <Link
          href="/"
          className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          Home
        </Link>

        <span>/</span>

        <Link
          href="/products"
          className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          Products
        </Link>

        <span>/</span>

        <span className="text-gray-800 dark:text-white">{product.title}</span>
      </div>

      <div className="grid grid-cols-1 gap-10 rounded-2xl bg-white p-5 shadow-md transition-colors duration-300 dark:bg-gray-800 md:grid-cols-2 md:p-8">
        <ProductGallery images={productImages} title={product.title} />

        <div className="flex flex-col justify-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
            {product.category.replaceAll("-", " ")}
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#1F2937] dark:text-white md:text-4xl">
            {product.title}
          </h1>

          {product.brand && (
            <p className="mt-3 text-gray-500 dark:text-gray-400">
              Brand: {product.brand}
            </p>
          )}

          <div className="mt-4 flex items-center gap-2">
            <span className="text-2xl text-orange-400">★</span>

            <span className="font-semibold text-orange-500">
              {product.rating}
            </span>

            <span className="text-sm text-gray-500 dark:text-gray-400">
              Customer rating
            </span>
          </div>

          <p className="mt-6 text-3xl font-bold text-indigo-600 dark:text-indigo-400">
            ${product.price.toFixed(2)}
          </p>

          <div className="mt-6">
            <h2 className="text-lg font-bold text-[#1F2937] dark:text-white">
              Product Description
            </h2>

            <p className="mt-2 leading-7 text-gray-600 dark:text-gray-300">
              {product.description}
            </p>
          </div>

          <p className="mt-5 text-sm text-gray-500 dark:text-gray-400">
            Availability:{" "}
            <span
              className={
                product.stock > 0
                  ? "font-semibold text-green-600 dark:text-green-400"
                  : "font-semibold text-red-600 dark:text-red-400"
              }
            >
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </p>

          <AddToCartButton product={product} />
        </div>
      </div>
    </main>
  );
}
