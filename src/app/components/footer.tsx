// components/AppFooter.tsx
import Link from "next/link";
import type { IconType } from "react-icons";
import { FaBagShopping } from "react-icons/fa6";
import { FaFacebook, FaYoutube, FaTwitter } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";

interface FooterLink {
  href: string;
  label: string;
}

interface SocialLink {
  href: string;
  label: string;
  icon: IconType;
  hoverClassName: string;
}

const quickLinks: FooterLink[] = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/orders", label: "Orders" },
  { href: "/login", label: "Login" },
];

const supportLinks: FooterLink[] = [
  { href: "#", label: "Help Center" },
  { href: "#", label: "Returns" },
  { href: "#", label: "Contact Us" },
];

const socialLinks: SocialLink[] = [
  {
    href: "#",
    label: "Facebook",
    icon: FaFacebook,
    hoverClassName: "hover:bg-blue-600",
  },
  {
    href: "#",
    label: "Instagram",
    icon: AiFillInstagram,
    hoverClassName: "hover:bg-pink-600",
  },
  {
    href: "#",
    label: "YouTube",
    icon: FaYoutube,
    hoverClassName: "hover:bg-red-600",
  },
  {
    href: "#",
    label: "Twitter",
    icon: FaTwitter,
    hoverClassName: "hover:bg-sky-500",
  },
];

export default function AppFooter() {
  return (
    <footer className="mt-10 border-t border-gray-700/60 bg-gray-800 text-white transition-colors duration-300 sm:mt-12 dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 sm:gap-10 sm:px-6 sm:py-12 lg:grid-cols-4 lg:px-8 lg:py-14">
        {/* Brand */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-3 text-2xl font-bold tracking-tight text-white transition-opacity hover:opacity-90"
          >
            <FaBagShopping
              aria-hidden="true"
              className="text-3xl text-blue-400"
            />
            <span>ShopEase</span>
          </Link>

          <p className="mt-3 max-w-xs text-sm leading-relaxed text-gray-300 sm:text-base dark:text-gray-400">
            Shop Smart. Live Better.
          </p>
        </div>

        {/* Quick Links */}
        <nav aria-label="Quick links">
          <h3 className="mb-4 text-lg font-semibold text-white">Quick Links</h3>
          <ul className="flex flex-col gap-2.5 text-sm text-gray-300 sm:text-base dark:text-gray-400">
            {quickLinks.map(({ href, label }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="inline-block transition-colors hover:text-white hover:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Support */}
        <nav aria-label="Support">
          <h3 className="mb-4 text-lg font-semibold text-white">Support</h3>
          <ul className="flex flex-col gap-2.5 text-sm text-gray-300 sm:text-base dark:text-gray-400">
            {supportLinks.map(({ href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  className="inline-block transition-colors hover:text-white hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Social Media */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">Follow Us</h3>
          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map(({ href, label, icon: Icon, hoverClassName }) => (
              <a
                key={label}
                href={href}
                aria-label={`Follow ShopEase on ${label}`}
                className={`flex size-10 items-center justify-center rounded-full bg-gray-700/80 text-lg text-gray-200 transition-all duration-200 hover:-translate-y-0.5 hover:text-white focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:outline-none dark:bg-gray-800 ${hoverClassName}`}
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-gray-700/80 dark:border-gray-800">
        <div className="mx-auto w-full max-w-7xl px-4 py-5 text-center text-xs text-gray-400 sm:px-6 sm:text-sm lg:px-8">
          © {new Date().getFullYear()} ShopEase. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
