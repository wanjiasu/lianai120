import clsx from "clsx";
import { ReactNode } from "react";

export default function CategoryTag({
  children,
  onClick,
  active,
  className,
}: {
  active?: boolean;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-block px-3 py-2 rounded-full bg-gradient-to-r from-pink-400 to-pink-500 text-white hover:from-pink-500 hover:to-pink-600 hover:scale-105 text-sm font-medium cursor-pointer transition-all duration-300 soft-shadow",
        className,
        {
          "!bg-gradient-to-r !from-pink-600 !to-pink-700 scale-105": active,
        },
      )}
      onClick={onClick}
    >
      {children}
    </span>
  );
}
