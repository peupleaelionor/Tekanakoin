import { Search, Eye, EyeOff, Trash2 } from "lucide-react";

type ListingStatus = "Active" | "Hidden" | "Draft" | "Sold";

const statusColors: Record<ListingStatus, string> = {
  Active: "bg-green-100 text-green-700",
  Hidden: "bg-red-100 text-red-700",
  Draft: "bg-gray-100 text-gray-700",
  Sold: "bg-blue-100 text-blue-700",
};

const listings = [
  {
    id: "1",
    image: "📱",
    title: "iPhone 14 Pro Max 256GB",
    seller: "Jean Mukendi",
    price: "$850",
    status: "Active" as ListingStatus,
    date: "2024-01-15",
  },
  {
    id: "2",
    image: "🚗",
    title: "Toyota Land Cruiser 2020",
    seller: "Patrick Lunda",
    price: "$35,000",
    status: "Active" as ListingStatus,
    date: "2024-01-14",
  },
  {
    id: "3",
    image: "🏠",
    title: "3BR Apartment in Gombe",
    seller: "Marie Kabongo",
    price: "$1,200/mo",
    status: "Draft" as ListingStatus,
    date: "2024-01-13",
  },
  {
    id: "4",
    image: "💻",
    title: "MacBook Pro M3 2023",
    seller: "Claude Tshisekedi",
    price: "$1,450",
    status: "Sold" as ListingStatus,
    date: "2024-01-12",
  },
  {
    id: "5",
    image: "👗",
    title: "Designer Dress Collection",
    seller: "Sophie Mwamba",
    price: "$250",
    status: "Hidden" as ListingStatus,
    date: "2024-01-11",
  },
  {
    id: "6",
    image: "🪑",
    title: "Modern Office Desk Set",
    seller: "Albert Ngoy",
    price: "$380",
    status: "Active" as ListingStatus,
    date: "2024-01-10",
  },
];

export default function ListingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Listings</h1>
          <p className="text-sm text-gray-500">Manage marketplace listings</p>
        </div>
      </div>

      {/* Search and filter bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search listings..."
            className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
          />
        </div>
        <select className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500">
          <option value="">All Statuses</option>
          <option value="active">Active</option>
          <option value="hidden">Hidden</option>
          <option value="draft">Draft</option>
          <option value="sold">Sold</option>
        </select>
        <select className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500">
          <option value="">All Categories</option>
          <option value="vehicles">Vehicles</option>
          <option value="real-estate">Real Estate</option>
          <option value="phones">Phones</option>
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-3 font-medium text-gray-500">Image</th>
                <th className="px-6 py-3 font-medium text-gray-500">Title</th>
                <th className="px-6 py-3 font-medium text-gray-500">Seller</th>
                <th className="px-6 py-3 font-medium text-gray-500">Price</th>
                <th className="px-6 py-3 font-medium text-gray-500">Status</th>
                <th className="px-6 py-3 font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {listings.map((listing) => (
                <tr key={listing.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-xl">
                      {listing.image}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{listing.title}</p>
                    <p className="text-xs text-gray-400">{listing.date}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{listing.seller}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{listing.price}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[listing.status]}`}
                    >
                      {listing.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="rounded-lg p-1.5 text-gray-400 hover:bg-blue-50 hover:text-blue-600" title="View">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="rounded-lg p-1.5 text-gray-400 hover:bg-amber-50 hover:text-amber-600" title="Hide">
                        <EyeOff className="h-4 w-4" />
                      </button>
                      <button className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600" title="Delete">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
