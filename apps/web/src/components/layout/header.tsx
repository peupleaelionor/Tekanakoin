"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, MessageSquare, Search, User } from "lucide-react";

import { places } from "@/lib/sample-data";

const cities = ["", ...places.map((place) => place.name)];

export function Header() {
  const [city, setCity] = useState("");

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white shadow-[0_1px_0_rgba(17,24,39,0.04)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-3 sm:px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-base font-bold text-white">
            T
            <span className="absolute -bottom-0.5 left-1 right-1 h-1 rounded-full bg-highlight" />
          </span>
          <span className="text-[15px] font-bold tracking-tight text-ink sm:text-lg">
            Tekanakoin
          </span>
        </Link>

        <form action="/explore" className="hidden min-w-0 flex-1 items-center gap-2 md:flex">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              name="q"
              type="search"
              placeholder="Que recherchez-vous ?"
              className="h-12 w-full rounded-xl border border-line bg-canvas pl-10 pr-3 text-sm text-ink outline-none focus:border-primary-600 focus:bg-white focus:ring-2 focus:ring-primary-600/20"
            />
          </div>
          <div className="relative w-40 shrink-0">
            <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <select
              name="city"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              className="h-12 w-full appearance-none rounded-xl border border-line bg-canvas pl-9 pr-3 text-sm text-ink outline-none focus:border-primary-600 focus:bg-white"
            >
              <option value="">Toute la RDC</option>
              {cities.filter(Boolean).map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </form>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Link
            href="/messages"
            aria-label="Messages"
            className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100"
          >
            <MessageSquare className="h-5 w-5" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-primary-600" />
          </Link>
          <Link
            href="/sell"
            aria-label="Compte"
            className="hidden rounded-lg p-2 text-gray-600 hover:bg-gray-100 sm:inline-flex"
          >
            <User className="h-5 w-5" />
          </Link>
          <Link
            href="/sell"
            className="inline-flex h-11 items-center rounded-xl bg-primary-600 px-3 text-sm font-semibold text-white sm:h-12 sm:px-4"
          >
            Déposer
            <span className="hidden sm:inline">&nbsp;une annonce</span>
          </Link>
        </div>
      </div>

      <form action="/explore" className="flex gap-2 border-t px-3 py-2 md:hidden">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            name="q"
            type="search"
            placeholder="Que recherchez-vous ?"
            className="h-12 w-full rounded-xl border border-line bg-white pl-10 pr-3 text-base text-ink outline-none focus:border-primary-600"
          />
        </div>
        <select
          name="city"
          className="h-12 w-[34%] rounded-xl border border-line bg-white px-2 text-sm text-ink"
        >
          <option value="">RDC</option>
          {cities.filter(Boolean).map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </form>
    </header>
  );
}
