import Image from "next/image";
import Link from "next/link";
import hero from "../Images/hero.jpg";
import { FaArrowRightLong } from "react-icons/fa6";

function AppHero() {
  return (
    <div className="relative ml-4 mr-4">
      <Image
        src={hero}
        alt="ShopEase hero banner"
        className="h-96 w-full rounded-xl object-cover"
      />

      <div className="absolute inset-0 rounded-xl bg-white/20 pl-12 pt-16 dark:bg-black/40">
        <div className="text-[#1F2937] dark:text-white">
          <h1 className="text-6xl font-bold">Better Style.</h1>

          <h1 className="text-6xl font-bold">Better You.</h1>

          <p className="text-2xl">Discover amazing products</p>

          <p className="text-2xl">at unbeatable prices.</p>

          <Link
            href="/products"
            className="mt-10 flex h-10 w-40 cursor-pointer items-center justify-center rounded-3xl bg-black pt-2 text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
          >
            Shop Now
            <FaArrowRightLong className="ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AppHero;
