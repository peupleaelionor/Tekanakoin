"use client";

import { useState } from "react";
import { Eye, MousePointer, TrendingUp, DollarSign, BarChart3, PieChart } from "lucide-react";
import { cn } from "@/lib/utils";

const periods = ["7d", "30d", "90d"] as const;
type Period = (typeof periods)[number];

const metrics = [
  { label: "Page Views", value: "284,391", change: "+14.2%", icon: Eye, color: "bg-blue-500" },
  { label: "Sessions", value: "48,219", change: "+8.1%", icon: MousePointer, color: "bg-purple-500" },
  { label: "Conversion Rate", value: "3.24%", change: "+0.5%", icon: TrendingUp, color: "bg-green-500" },
  { label: "Avg. Order Value", value: "$127.50", change: "+12.3%", icon: DollarSign, color: "bg-amber-500" },
];

const topCategories = [
  { name: "Vehicles", listings: 1245, revenue: "$142,300" },
  { name: "Phones & Tablets", listings: 987, revenue: "$89,400" },
  { name: "Real Estate", listings: 654, revenue: "$234,100" },
  { name: "Electronics", listings: 543, revenue: "$67,200" },
  { name: "Fashion", listings: 432, revenue: "$34,800" },
];

const topCities = [
  { name: "Kinshasa", users: 5420, percentage: 42 },
  { name: "Lubumbashi", users: 2180, percentage: 17 },
  { name: "Paris", users: 1890, percentage: 15 },
  { name: "Brazzaville", users: 1240, percentage: 10 },
  { name: "Goma", users: 890, percentage: 7 },
];

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<Period>("30d");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-sm text-gray-500">Platform performance and insights</p>
        </div>

        {/* Period selector */}
        <div className="flex rounded-lg border border-gray-200 bg-white p-1">
          {periods.map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                period === p
                  ? "bg-primary-600 text-white"
                  : "text-gray-500 hover:text-gray-900"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.label} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className={`rounded-lg ${metric.color} p-2.5`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <span className="text-xs font-medium text-green-600">{metric.change}</span>
              </div>
              <p className="mt-4 text-2xl font-bold text-gray-900">{metric.value}</p>
              <p className="text-sm text-gray-500">{metric.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Traffic Overview</h2>
          <div className="flex h-64 items-center justify-center rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50">
            <div className="text-center">
              <BarChart3 className="mx-auto h-12 w-12 text-blue-400" />
              <p className="mt-2 text-sm text-gray-500">Traffic chart — {period} period</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Revenue Breakdown</h2>
          <div className="flex h-64 items-center justify-center rounded-lg bg-gradient-to-br from-green-50 to-emerald-50">
            <div className="text-center">
              <PieChart className="mx-auto h-12 w-12 text-green-400" />
              <p className="mt-2 text-sm text-gray-500">Revenue breakdown — {period} period</p>
            </div>
          </div>
        </div>
      </div>

      {/* Lists row */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Top categories */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Top Categories</h2>
          <div className="space-y-3">
            {topCategories.map((cat, idx) => (
              <div key={cat.name} className="flex items-center justify-between rounded-lg border border-gray-100 p-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-600">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{cat.name}</p>
                    <p className="text-xs text-gray-400">{cat.listings} listings</p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-gray-900">{cat.revenue}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top cities */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Top Cities</h2>
          <div className="space-y-4">
            {topCities.map((city) => (
              <div key={city.name}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-900">{city.name}</span>
                  <span className="text-gray-500">{city.users.toLocaleString()} users ({city.percentage}%)</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-primary-500 transition-all"
                    style={{ width: `${city.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
