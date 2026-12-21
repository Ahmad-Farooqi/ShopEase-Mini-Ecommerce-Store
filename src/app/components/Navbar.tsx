"use client";

import Link from "next/link";
import { PiShoppingCartSimpleFill } from "react-icons/pi";
import { FaSearch, FaSun, FaMoon } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
import { useAppSelector } from "../../redux/hooks";
import { useTheme } from "../context/ThemeContext";
import { selectCartItemCount } from "../../redux/cartSelectors";

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const router = useRouter();

  const cartCount = useAppSelector(selectCartItemCount);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <nav className="sticky top-0 z-50 m-4 flex min-h-20 items-center justify-between gap-4 rounded-md bg-white px-5 py-3 text-black shadow-md dark:bg-gray-900 dark:text-white">
      <Link href="/" className="flex shrink-0 items-center">
        <PiShoppingCartSimpleFill className="text-4xl text-blue-600" />

        <h3 className="ml-2 text-2xl font-bold text-[#1F2937] dark:text-white">
          ShopEase
        </h3>
      </Link>

      <div className="flex items-center gap-5 font-bold text-[#1F2937] dark:text-gray-200">
        <Link href="/" className="hover:underline">
          Home
        </Link>

        <Link href="/products" className="hover:underline">
          Products
        </Link>

        <Link href="/categories" className="hover:underline">
          Categories
        </Link>

        <Link href="/orders" className="hover:underline">
          Orders
        </Link>
      </div>

      <button
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="rounded-full p-2 text-xl hover:bg-gray-200 dark:text-white dark:hover:bg-gray-700"
      >
        {theme === "light" ? <FaMoon /> : <FaSun />}
      </button>

      <div className="flex shrink-0 items-center gap-5 text-xl text-[#1F2937] dark:text-gray-200">
        <Link
          href="/products"
          className="text-3xl"
          aria-label="Search products"
        >
          <FaSearch />
        </Link>

        <Link
          href="/cart"
          className="relative text-4xl"
          aria-label="Shopping cart"
        >
          <IoCartOutline />

          {cartCount > 0 && (
            <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
              {cartCount}
            </span>
          )}
        </Link>

        {user ? (
          <div className="flex items-center gap-3">
            <span className="whitespace-nowrap text-sm font-semibold">
              {user.firstName}
            </span>

            <button
              onClick={handleLogout}
              className="whitespace-nowrap rounded-lg bg-red-500 px-3 py-2 text-sm text-white hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        ) : (
          <Link href="/login" aria-label="Login">
            <CgProfile />
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
