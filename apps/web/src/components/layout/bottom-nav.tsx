"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageSquare, Plus, Search, User } from "lucide-react";

export function BottomNav() {
  const path = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t bg-white md:hidden">
      <div className="grid h-16 grid-cols-4 items-end px-2 pb-1">
        <NavItem href="/explore" label="Recherche" icon={Search} active={path.startsWith("/explore") || path === "/"} />
        <NavItem href="/messages" label="Messages" icon={MessageSquare} active={path.startsWith("/messages")} />
        <Link
          href="/sell"
          className="-mt-5 flex flex-col items-center gap-0.5 text-[11px] font-semibold text-primary-800"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-price text-white shadow-lg shadow-price/30">
            <Plus className="h-6 w-6" />
          </span>
          Déposer
        </Link>
        <NavItem href="/compte" label="Compte" icon={User} active={path.startsWith("/compte")} />
      </div>
    </nav>
  );
}

function NavItem({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string;
  label: string;
  icon: typeof Search;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex flex-col items-center gap-0.5 pb-1 text-[11px] font-medium ${
        active ? "text-primary-700" : "text-gray-500"
      }`}
    >
      <Icon className="h-5 w-5" />
      {label}
    </Link>
  );
}
