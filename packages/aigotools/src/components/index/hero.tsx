import clsx from "clsx";
import { useTranslations } from "next-intl";
import { Istok_Web } from "next/font/google";

const istokWeb = Istok_Web({
  subsets: ["latin"],
  weight: "700",
});

export default function Hero() {
  const t = useTranslations("index");

  return (
    <div className="relative">
      {/* 装饰性圆点 */}
      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 nail-dots"></div>
      
      <div
        className={clsx(
          istokWeb.className,
          "mt-16 sm:mt-24 text-4xl sm:text-6xl max-w-[1000px] !leading-[1.2] mx-auto font-bold text-center",
          "bg-gradient-to-r from-pink-600 via-pink-500 to-pink-400 bg-clip-text text-transparent",
          "drop-shadow-lg"
        )}
      >
        {t("slogan")}
      </div>
      
      {/* 副标题 */}
      <div className="mt-6 text-lg sm:text-xl text-center text-pink-700 font-medium max-w-[600px] mx-auto">
        Connect hearts across borders and discover meaningful relationships worldwide
      </div>
      
      {/* 装饰性元素 */}
      <div className="flex justify-center mt-8 space-x-2">
        <div className="w-3 h-3 bg-pink-400 rounded-full animate-pulse"></div>
        <div className="w-3 h-3 bg-pink-500 rounded-full animate-pulse delay-100"></div>
        <div className="w-3 h-3 bg-pink-600 rounded-full animate-pulse delay-200"></div>
      </div>
    </div>
  );
}
