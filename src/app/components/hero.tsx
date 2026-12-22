import Image from "next/image";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";
import hero from "../Images/hero.jpg";

export default function AppHero() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative flex min-h-70 w-full items-center overflow-hidden rounded-xl sm:min-h-95 md:min-h-112 lg:min-h-128 xl:min-h-144">
        <Image
          src={hero}
          alt="ShopEase hero banner"
          fill
          priority
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-r from-white/80 via-white/50 to-white/15 sm:to-transparent dark:from-black/75 dark:via-black/50 dark:to-black/15 sm:dark:to-transparent"
        />

        <div className="relative z-10 w-full px-6 py-10 sm:px-10 sm:py-12 md:px-12 md:py-16 lg:px-16">
          <div className="max-w-lg text-[#1F2937] md:max-w-xl dark:text-white">
            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
              Better Style.
              <br />
              Better You.
            </h1>

            <p className="mt-3 text-base sm:mt-4 sm:text-lg md:text-xl lg:text-2xl">
              Discover amazing products
              <br className="hidden sm:block" /> at unbeatable prices.
            </p>

            <Link
              href="/products"
              className="mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800 sm:mt-8 sm:px-7 sm:py-3 sm:text-base md:mt-10 dark:bg-white dark:text-black dark:hover:bg-gray-200"
            >
              Shop Now
              <FaArrowRightLong aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
