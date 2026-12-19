import Link from "next/link";
import { FaBagShopping } from "react-icons/fa6";
import { FaFacebook, FaYoutube, FaTwitter } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";

function AppFooter() {
  return (
    <footer className="mt-10 bg-gray-800 text-white transition-colors duration-300 dark:bg-gray-950">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center text-2xl font-bold">
            <FaBagShopping className="mr-4 text-4xl" />
            ShopEase
          </div>

          <p className="text-gray-300 dark:text-gray-400">
            Shop Smart. Live Better.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-bold">Quick Links</h3>

          <div className="flex flex-col gap-2 text-gray-300 dark:text-gray-400">
            <Link
              href="/"
              className="w-fit transition hover:text-white hover:underline"
            >
              Home
            </Link>

            <Link
              href="/products"
              className="w-fit transition hover:text-white hover:underline"
            >
              Products
            </Link>

            <Link
              href="/orders"
              className="w-fit transition hover:text-white hover:underline"
            >
              Orders
            </Link>

            <Link
              href="/login"
              className="w-fit transition hover:text-white hover:underline"
            >
              Login
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-bold">Support</h3>

          <div className="flex flex-col gap-2 text-gray-300 dark:text-gray-400">
            <a
              href="#"
              className="w-fit transition hover:text-white hover:underline"
            >
              Help Center
            </a>

            <a
              href="#"
              className="w-fit transition hover:text-white hover:underline"
            >
              Returns
            </a>

            <a
              href="#"
              className="w-fit transition hover:text-white hover:underline"
            >
              Contact Us
            </a>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-xl font-bold">Follow Us</h3>

          <div className="flex gap-4 text-xl">
            <FaFacebook className="cursor-pointer transition hover:scale-110 hover:text-blue-400" />
            <AiFillInstagram className="cursor-pointer transition hover:scale-110 hover:text-pink-400" />
            <FaYoutube className="cursor-pointer transition hover:scale-110 hover:text-red-500" />
            <FaTwitter className="cursor-pointer transition hover:scale-110 hover:text-sky-400" />
          </div>
        </div>
      </div>

      <div className="border-t border-gray-600 py-4 text-center text-sm text-gray-400 dark:border-gray-800">
        © {new Date().getFullYear()} ShopEase. All rights reserved.
      </div>
    </footer>
  );
}

export default AppFooter;
