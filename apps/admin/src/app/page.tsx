import {
  Users,
  Package,
  ShoppingCart,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Flag,
  Eye,
  BarChart3,
} from "lucide-react";

const stats = [
  {
    label: "Total Users",
    value: "12,847",
    change: "+12.5%",
    trend: "up" as const,
    icon: Users,
    color: "bg-blue-500",
  },
  {
    label: "Active Listings",
    value: "3,429",
    change: "+8.2%",
    trend: "up" as const,
    icon: Package,
    color: "bg-green-500",
  },
  {
    label: "Total Orders",
    value: "1,893",
    change: "-2.4%",
    trend: "down" as const,
    icon: ShoppingCart,
    color: "bg-purple-500",
  },
  {
    label: "Revenue",
    value: "$48,290",
    change: "+18.7%",
    trend: "up" as const,
    icon: DollarSign,
    color: "bg-amber-500",
  },
];

const recentActivity = [
  { id: 1, user: "Jean Mukendi", action: "Listed a new item", item: "iPhone 14 Pro Max", time: "2 minutes ago" },
  { id: 2, user: "Marie Kabongo", action: "Completed an order", item: "Samsung Galaxy S24", time: "15 minutes ago" },
  { id: 3, user: "Patrick Lunda", action: "Reported a listing", item: "Suspicious Electronics", time: "32 minutes ago" },
  { id: 4, user: "Sophie Mwamba", action: "Registered as a new user", item: "", time: "1 hour ago" },
  { id: 5, user: "Claude Tshisekedi", action: "Updated listing", item: "Toyota Land Cruiser 2020", time: "2 hours ago" },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500">Welcome back. Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-lg ${stat.color} p-2.5`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <span
                  className={`inline-flex items-center gap-1 text-xs font-medium ${
                    stat.trend === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  )}
                  {stat.change}
                </span>
              </div>
              <p className="mt-4 text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts and activity */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Charts area */}
        <div className="xl:col-span-2 space-y-6">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Revenue Chart</h2>
            <div className="flex h-64 items-center justify-center rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50">
              <div className="text-center">
                <BarChart3 className="mx-auto h-12 w-12 text-blue-400" />
                <p className="mt-2 text-sm text-gray-500">Revenue chart visualization</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Orders Chart</h2>
            <div className="flex h-48 items-center justify-center rounded-lg bg-gradient-to-br from-purple-50 to-pink-50">
              <div className="text-center">
                <ShoppingCart className="mx-auto h-12 w-12 text-purple-400" />
                <p className="mt-2 text-sm text-gray-500">Orders chart visualization</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Recent activity */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex gap-3">
                  <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-500" />
                  <div className="min-w-0">
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{activity.user}</span>{" "}
                      {activity.action}
                      {activity.item && (
                        <span className="text-gray-500"> — {activity.item}</span>
                      )}
                    </p>
                    <p className="text-xs text-gray-400">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">Quick Actions</h2>
            <div className="space-y-2">
              <a
                href="/reports"
                className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                <Flag className="h-4 w-4 text-red-500" />
                Review Reports
                <span className="ml-auto rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700">
                  3
                </span>
              </a>
              <a
                href="/listings"
                className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                <Eye className="h-4 w-4 text-amber-500" />
                Moderate Listings
              </a>
              <a
                href="/analytics"
                className="flex items-center gap-3 rounded-lg border border-gray-200 p-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                <BarChart3 className="h-4 w-4 text-blue-500" />
                View Analytics
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
