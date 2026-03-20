import { Search, Eye, CheckCircle, XCircle } from "lucide-react";

type ReportStatus = "Pending" | "Reviewed" | "Action Taken" | "Dismissed";

const statusColors: Record<ReportStatus, string> = {
  Pending: "bg-yellow-100 text-yellow-700",
  Reviewed: "bg-blue-100 text-blue-700",
  "Action Taken": "bg-green-100 text-green-700",
  Dismissed: "bg-gray-100 text-gray-700",
};

const reports = [
  {
    id: "1",
    reporter: "Marie Kabongo",
    reportedItem: "Suspicious Electronics Listing",
    reason: "Potential scam — price too low for item",
    status: "Pending" as ReportStatus,
    date: "2024-01-15",
  },
  {
    id: "2",
    reporter: "Patrick Lunda",
    reportedItem: "User: FakeTrader123",
    reason: "Fraudulent seller with fake reviews",
    status: "Pending" as ReportStatus,
    date: "2024-01-14",
  },
  {
    id: "3",
    reporter: "Sophie Mwamba",
    reportedItem: "iPhone 13 Listing #4521",
    reason: "Misleading photos — product doesn't match",
    status: "Reviewed" as ReportStatus,
    date: "2024-01-13",
  },
  {
    id: "4",
    reporter: "Claude Tshisekedi",
    reportedItem: "User: SpamBot99",
    reason: "Spamming multiple listings with same content",
    status: "Action Taken" as ReportStatus,
    date: "2024-01-12",
  },
  {
    id: "5",
    reporter: "Albert Ngoy",
    reportedItem: "Furniture Listing #7823",
    reason: "Inappropriate content in description",
    status: "Dismissed" as ReportStatus,
    date: "2024-01-11",
  },
  {
    id: "6",
    reporter: "Jean Mukendi",
    reportedItem: "Car Listing #3201",
    reason: "Stolen vehicle — plates match police report",
    status: "Pending" as ReportStatus,
    date: "2024-01-10",
  },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <p className="text-sm text-gray-500">Review and moderate reported content</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-yellow-600">3</p>
          <p className="text-sm text-gray-500">Pending</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-blue-600">1</p>
          <p className="text-sm text-gray-500">Reviewed</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-green-600">1</p>
          <p className="text-sm text-gray-500">Action Taken</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <p className="text-2xl font-bold text-gray-600">1</p>
          <p className="text-sm text-gray-500">Dismissed</p>
        </div>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search reports..."
            className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
          />
        </div>
        <select className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500">
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="reviewed">Reviewed</option>
          <option value="action-taken">Action Taken</option>
          <option value="dismissed">Dismissed</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-3 font-medium text-gray-500">Reporter</th>
                <th className="px-6 py-3 font-medium text-gray-500">Reported Item</th>
                <th className="px-6 py-3 font-medium text-gray-500">Reason</th>
                <th className="px-6 py-3 font-medium text-gray-500">Status</th>
                <th className="px-6 py-3 font-medium text-gray-500">Date</th>
                <th className="px-6 py-3 font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{report.reporter}</td>
                  <td className="px-6 py-4 text-gray-700">{report.reportedItem}</td>
                  <td className="max-w-xs px-6 py-4 text-gray-500">
                    <p className="truncate">{report.reason}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[report.status]}`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{report.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="rounded-lg p-1.5 text-gray-400 hover:bg-blue-50 hover:text-blue-600" title="Review">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="rounded-lg p-1.5 text-gray-400 hover:bg-green-50 hover:text-green-600" title="Take Action">
                        <CheckCircle className="h-4 w-4" />
                      </button>
                      <button className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600" title="Dismiss">
                        <XCircle className="h-4 w-4" />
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
