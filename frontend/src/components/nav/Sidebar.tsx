"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Home", href: "/dashboard" },
  { label: "Orders", href: "/dashboard/orders" },
  { label: "Summary", href: "/dashboard/summary" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 shrink-0 border-r border-gray-200 bg-white px-4 py-6">
      <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-gray-400">
        Dash Starter
      </p>
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
              pathname === href
                ? "bg-blue-50 text-blue-700"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
