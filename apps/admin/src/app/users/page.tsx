import { Eye, Ban, ArrowUpCircle, Search } from "lucide-react";

type UserRole = "Admin" | "Moderator" | "Agent" | "User";
type UserStatus = "Active" | "Blocked" | "Pending";

const roleColors: Record<UserRole, string> = {
  Admin: "bg-purple-100 text-purple-700",
  Moderator: "bg-blue-100 text-blue-700",
  Agent: "bg-green-100 text-green-700",
  User: "bg-gray-100 text-gray-700",
};

const statusColors: Record<UserStatus, string> = {
  Active: "bg-green-100 text-green-700",
  Blocked: "bg-red-100 text-red-700",
  Pending: "bg-yellow-100 text-yellow-700",
};

const users = [
  {
    id: "1",
    name: "Jean Mukendi",
    email: "jean.mukendi@email.com",
    role: "Admin" as UserRole,
    trustScore: 98,
    status: "Active" as UserStatus,
    avatar: "JM",
    joined: "2023-06-15",
  },
  {
    id: "2",
    name: "Marie Kabongo",
    email: "marie.k@email.com",
    role: "Moderator" as UserRole,
    trustScore: 95,
    status: "Active" as UserStatus,
    avatar: "MK",
    joined: "2023-08-22",
  },
  {
    id: "3",
    name: "Patrick Lunda",
    email: "patrick.lunda@email.com",
    role: "Agent" as UserRole,
    trustScore: 87,
    status: "Active" as UserStatus,
    avatar: "PL",
    joined: "2023-10-05",
  },
  {
    id: "4",
    name: "Sophie Mwamba",
    email: "sophie.m@email.com",
    role: "User" as UserRole,
    trustScore: 72,
    status: "Pending" as UserStatus,
    avatar: "SM",
    joined: "2024-01-10",
  },
  {
    id: "5",
    name: "Albert Ngoy",
    email: "albert.ngoy@email.com",
    role: "User" as UserRole,
    trustScore: 45,
    status: "Blocked" as UserStatus,
    avatar: "AN",
    joined: "2023-12-01",
  },
];

function getTrustScoreColor(score: number) {
  if (score >= 80) return "text-green-600";
  if (score >= 60) return "text-yellow-600";
  return "text-red-600";
}

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Users</h1>
        <p className="text-sm text-gray-500">Manage platform users and roles</p>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
          />
        </div>
        <select className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500">
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="moderator">Moderator</option>
          <option value="agent">Agent</option>
          <option value="user">User</option>
        </select>
        <select className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-700 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500">
          <option value="">All Statuses</option>
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-3 font-medium text-gray-500">User</th>
                <th className="px-6 py-3 font-medium text-gray-500">Email</th>
                <th className="px-6 py-3 font-medium text-gray-500">Role</th>
                <th className="px-6 py-3 font-medium text-gray-500">Trust Score</th>
                <th className="px-6 py-3 font-medium text-gray-500">Status</th>
                <th className="px-6 py-3 font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
                        {user.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-400">Joined {user.joined}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${roleColors[user.role]}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`font-semibold ${getTrustScoreColor(user.trustScore)}`}>
                      {user.trustScore}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[user.status]}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="rounded-lg p-1.5 text-gray-400 hover:bg-blue-50 hover:text-blue-600" title="View">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600" title="Block">
                        <Ban className="h-4 w-4" />
                      </button>
                      <button className="rounded-lg p-1.5 text-gray-400 hover:bg-green-50 hover:text-green-600" title="Promote">
                        <ArrowUpCircle className="h-4 w-4" />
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
