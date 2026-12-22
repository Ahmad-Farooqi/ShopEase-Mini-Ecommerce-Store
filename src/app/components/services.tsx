// components/AppService.tsx
import type { IconType } from "react-icons";
import { FaTruck } from "react-icons/fa";
import { GrSecure } from "react-icons/gr";
import { FiHeadphones } from "react-icons/fi";

interface ServiceItem {
  id: string;
  icon: IconType;
  iconClassName: string;
  text: string;
}

const services: ServiceItem[] = [
  {
    id: "shipping",
    icon: FaTruck,
    iconClassName: "text-blue-600 dark:text-blue-400",
    text: "Free Shipping on orders over $50",
  },
  {
    id: "payment",
    icon: GrSecure,
    iconClassName: "text-green-600 dark:text-green-400",
    text: "Secure Payment 100% secure",
  },
  {
    id: "support",
    icon: FiHeadphones,
    iconClassName: "text-purple-600 dark:text-purple-400",
    text: "24/7 Support We're here to help",
  },
];

export default function AppService() {
  return (
    <section className="mx-auto mt-8 w-full max-w-7xl px-4 sm:mt-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
        {services.map(({ id, icon: Icon, iconClassName, text }) => (
          <div
            key={id}
            className="flex min-h-20 items-center gap-3 rounded-2xl bg-[#EEF1F7] px-5 py-4 lg:gap-4 lg:px-6 dark:bg-gray-800"
          >
            <Icon
              aria-hidden="true"
              className={`shrink-0 text-3xl lg:text-4xl ${iconClassName}`}
            />
            <p className="text-sm font-bold text-[#1F2937] sm:text-base dark:text-white">
              {text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
