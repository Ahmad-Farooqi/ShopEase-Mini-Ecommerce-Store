"use client";

import { useState } from "react";
import Link from "next/link";
import { PiShoppingCartSimpleFill } from "react-icons/pi";
import { FaSearch, FaSun, FaMoon, FaBars, FaTimes } from "react-icons/fa";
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

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    router.push("/login");
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 m-2 sm:m-4 rounded-md bg-white text-black shadow-md dark:bg-gray-900 dark:text-white">
      {/* Main Navbar */}
      <div className="flex min-h-16 items-center justify-between gap-3 px-3 py-3 sm:px-5">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center"
        >
          <PiShoppingCartSimpleFill className="text-3xl text-blue-600 sm:text-4xl" />

          <h3 className="ml-2 text-xl font-bold text-[#1F2937] dark:text-white sm:text-2xl">
            ShopEase
          </h3>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 font-bold text-[#1F2937] dark:text-gray-200 lg:flex xl:gap-7">
          <Link href="/" className="hover:text-blue-600 hover:underline">
            Home
          </Link>

          <Link
            href="/products"
            className="hover:text-blue-600 hover:underline"
          >
            Products
          </Link>

          <Link
            href="/categories"
            className="hover:text-blue-600 hover:underline"
          >
            Categories
          </Link>

          <Link href="/orders" className="hover:text-blue-600 hover:underline">
            Orders
          </Link>
        </div>

        {/* Right Side Icons */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full p-2 text-lg hover:bg-gray-200 dark:text-white dark:hover:bg-gray-700 sm:text-xl"
          >
            {theme === "light" ? <FaMoon /> : <FaSun />}
          </button>

          {/* Search */}
          <Link
            href="/products"
            className="text-xl hover:text-blue-600 sm:text-2xl"
            aria-label="Search products"
          >
            <FaSearch />
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative text-3xl hover:text-blue-600 sm:text-4xl"
            aria-label="Shopping cart"
          >
            <IoCartOutline />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User Authentication */}
          {user ? (
            <div className="hidden items-center gap-3 sm:flex">
              <span className="max-w-24 truncate text-sm font-semibold">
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
            <Link
              href="/login"
              aria-label="Login"
              className="hidden text-2xl sm:block"
            >
              <CgProfile />
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="text-2xl lg:hidden"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <div className="border-t border-gray-200 px-5 py-4 dark:border-gray-700 lg:hidden">
          <div className="flex flex-col gap-4 font-semibold text-[#1F2937] dark:text-gray-200">
            <Link href="/" onClick={closeMenu} className="hover:text-blue-600">
              Home
            </Link>

            <Link
              href="/products"
              onClick={closeMenu}
              className="hover:text-blue-600"
            >
              Products
            </Link>

            <Link
              href="/categories"
              onClick={closeMenu}
              className="hover:text-blue-600"
            >
              Categories
            </Link>

            <Link
              href="/orders"
              onClick={closeMenu}
              className="hover:text-blue-600"
            >
              Orders
            </Link>

            {/* Mobile User Authentication */}
            {user ? (
              <div className="flex items-center justify-between border-t border-gray-200 pt-4 dark:border-gray-700">
                <span className="font-semibold">{user.firstName}</span>

                <button
                  onClick={handleLogout}
                  className="rounded-lg bg-red-500 px-4 py-2 text-sm text-white hover:bg-red-600"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={closeMenu}
                className="flex items-center gap-2 border-t border-gray-200 pt-4 hover:text-blue-600 dark:border-gray-700"
              >
                <CgProfile className="text-xl" />
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
