"use client";

import Link from "next/link";
import ThemeSwitch from "./theme/theme-switch";

export default function Header() {
  return (
    <header className="py-4 px-6 flex justify-between items-center bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <Link href="/" className="text-xl font-bold">
        Multi-Role Auth Demo
      </Link>
      <ThemeSwitch />
    </header>
  );
}
