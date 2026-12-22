"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PiShoppingCartSimpleFill } from "react-icons/pi";
import { FaSearch, FaSun, FaMoon, FaBars, FaTimes } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useAppSelector } from "../../redux/hooks";
import { selectCartItemCount } from "../../redux/cartSelectors";

interface NavLink {
  href: string;
  label: string;
}

const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/categories", label: "Categories" },
  { href: "/orders", label: "Orders" },
];

export default function Navbar() {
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
    <header className="sticky top-0 z-50 mb-4 w-full border-b border-gray-200 bg-white/95 text-black shadow-sm backdrop-blur-sm sm:mb-6 dark:border-gray-800 dark:bg-gray-900/95 dark:text-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        {/* Main Navbar */}
        <div className="flex h-16 items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-1.5 sm:gap-2"
          >
            <PiShoppingCartSimpleFill
              aria-hidden="true"
              className="text-2xl text-blue-600 sm:text-3xl dark:text-blue-500"
            />
            <span className="text-lg font-bold tracking-tight text-[#1F2937] sm:text-2xl dark:text-white">
              ShopEase
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 font-semibold text-[#1F2937] lg:flex xl:gap-8 dark:text-gray-200">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="whitespace-nowrap transition-colors hover:text-blue-600 hover:underline dark:hover:text-blue-400"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Right Side Icons */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2 lg:gap-3">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="cursor-pointer rounded-full p-1.5 text-lg transition-colors hover:bg-gray-100 sm:p-2 sm:text-xl dark:text-white dark:hover:bg-gray-800"
            >
              {theme === "light" ? (
                <FaMoon aria-hidden="true" />
              ) : (
                <FaSun aria-hidden="true" />
              )}
            </button>

            {/* Search */}
            <Link
              href="/products"
              aria-label="Search products"
              className="rounded-full p-1.5 text-lg transition-colors hover:bg-gray-100 hover:text-blue-600 sm:p-2 sm:text-xl dark:hover:bg-gray-800 dark:hover:text-blue-400"
            >
              <FaSearch aria-hidden="true" />
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              aria-label="Shopping cart"
              className="relative rounded-full p-1.5 text-2xl transition-colors hover:bg-gray-100 hover:text-blue-600 sm:p-2 dark:hover:bg-gray-800 dark:hover:text-blue-400"
            >
              <IoCartOutline aria-hidden="true" />

              {cartCount > 0 && (
                <span className="absolute top-0 right-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs leading-none font-bold text-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            {/* User Authentication (Tablet & Desktop) */}
            {user ? (
              <div className="hidden items-center gap-3 pl-1 sm:flex">
                <span className="max-w-24 truncate text-sm font-semibold text-[#1F2937] md:max-w-32 dark:text-gray-200">
                  {user.firstName}
                </span>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="cursor-pointer rounded-lg bg-red-500 px-3 py-1.5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-red-600"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                aria-label="Login"
                className="hidden rounded-full p-2 text-2xl transition-colors hover:bg-gray-100 hover:text-blue-600 sm:flex dark:hover:bg-gray-800 dark:hover:text-blue-400"
              >
                <CgProfile aria-hidden="true" />
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="cursor-pointer rounded-full p-1.5 text-xl transition-colors hover:bg-gray-100 sm:p-2 sm:text-2xl lg:hidden dark:hover:bg-gray-800"
            >
              {menuOpen ? (
                <FaTimes aria-hidden="true" />
              ) : (
                <FaBars aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Menu */}
        {menuOpen && (
          <div
            id="mobile-menu"
            className="border-t border-gray-200 py-3 lg:hidden dark:border-gray-800"
          >
            <div className="flex flex-col gap-1 font-semibold text-[#1F2937] dark:text-gray-200">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  className="rounded-lg px-3 py-2 transition-colors hover:bg-gray-100 hover:text-blue-600 dark:hover:bg-gray-800 dark:hover:text-blue-400"
                >
                  {label}
                </Link>
              ))}

              {/* Mobile-only User Authentication (prevents duplicate on tablets) */}
              <div className="mt-2 border-t border-gray-200 pt-3 sm:hidden dark:border-gray-800">
                {user ? (
                  <div className="flex items-center justify-between gap-3 px-3">
                    <span className="truncate font-semibold">
                      {user.firstName}
                    </span>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="cursor-pointer rounded-lg bg-red-500 px-4 py-2 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-red-600"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    onClick={closeMenu}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 transition-colors hover:bg-gray-100 hover:text-blue-600 dark:hover:bg-gray-800 dark:hover:text-blue-400"
                  >
                    <CgProfile aria-hidden="true" className="text-xl" />
                    Login
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
