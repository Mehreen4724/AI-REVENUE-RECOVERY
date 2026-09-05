"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { label: "📊 Overview", href: "/dashboard" },
  { label: "📦 Manage Products", href: "/manage-products" },
  { label: "🛍️ Store", href: "/store" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-56 h-screen bg-gray-900 text-white p-4 sticky top-0">
      <h2 className="text-xl font-bold mb-6">AI Revenue Recovery</h2>
      <ul className="space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`block px-3 py-2 rounded-md text-sm font-medium transition ${
                  isActive
                    ? "bg-teal-600 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}