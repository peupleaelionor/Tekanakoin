"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { categories, categoryLabels } from "@/lib/sample-data";

export function CategoryBar() {
  const params = useSearchParams();
  const path = usePathname();
  const active = params.get("category") || "all";

  const items = [
    { id: "all", label: "Toutes" },
    ...categories.map((cat) => ({
      id: cat.id,
      label: categoryLabels[cat.id],
    })),
  ];

  return (
    <div className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-2.5 [scrollbar-width:none]">
        {items.map((item) => {
          const href =
            item.id === "all"
              ? path.startsWith("/explore")
                ? "/explore"
                : "/"
              : `/explore?category=${item.id}`;
          const on = active === item.id;
          return (
            <Link
              key={item.id}
              href={href}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium ${
                on
                  ? "bg-primary-600 text-white"
                  : "bg-canvas text-ink hover:bg-primary-50"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
