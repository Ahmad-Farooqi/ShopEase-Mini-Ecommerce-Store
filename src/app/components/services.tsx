import { FaTruck } from "react-icons/fa";
import { GrSecure } from "react-icons/gr";
import { FiHeadphones } from "react-icons/fi";

function AppService() {
  return (
    <div className="mx-4 mt-10 flex flex-wrap justify-center gap-6 lg:gap-12">
      <div className="flex min-h-20 w-64 items-center gap-4 rounded-2xl bg-[#EEF1F7] px-5 py-3 dark:bg-gray-800">
        <FaTruck className="shrink-0 text-4xl text-blue-600 dark:text-blue-400" />

        <p className="font-bold text-[#1F2937] dark:text-white">
          Free Shipping on orders over $50
        </p>
      </div>

      <div className="flex min-h-20 w-64 items-center gap-4 rounded-2xl bg-[#EEF1F7] px-5 py-3 dark:bg-gray-800">
        <GrSecure className="shrink-0 text-4xl text-green-600 dark:text-green-400" />

        <p className="font-bold text-[#1F2937] dark:text-white">
          Secure Payment 100% secure
        </p>
      </div>

      <div className="flex min-h-20 w-64 items-center gap-4 rounded-2xl bg-[#EEF1F7] px-5 py-3 dark:bg-gray-800">
        <FiHeadphones className="shrink-0 text-4xl text-purple-600 dark:text-purple-400" />

        <p className="font-bold text-[#1F2937] dark:text-white">
          24/7 Support We're here to help
        </p>
      </div>
    </div>
  );
}

export default AppService;
