import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Users,
  UserRound,
  ShieldCheck,
  UserCheck,
  UserX,
  Search,
  RefreshCw,
  Mail,
  Shield,
  CircleUserRound,
  LoaderCircle,
  AlertCircle,
  Sparkles,
} from "lucide-react";

export default function AdminUserPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  async function loadUsers() {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please login to view users.");
        return;
      }

      const response = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL || "http://localhost:5000"}/api/users`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(response.data.users || []);
    } catch (err) {
      console.error("Failed to load users:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load users. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  const stats = useMemo(() => ({
    total: users.length,
    admins: users.filter((u) => u.type === "admin").length,
    customers: users.filter((u) => u.type !== "admin").length,
    active: users.filter((u) => !u.isBlocked).length,
    blocked: users.filter((u) => u.isBlocked).length,
  }), [users]);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const fullName =
        `${user.firstName || ""} ${user.lastName || ""}`.toLowerCase();

      const matchesSearch =
        fullName.includes(search.toLowerCase()) ||
        (user.email || "").toLowerCase().includes(search.toLowerCase());

      let matchesFilter = true;

      if (filter === "admin") matchesFilter = user.type === "admin";
      if (filter === "customer") matchesFilter = user.type !== "admin";
      if (filter === "active") matchesFilter = !user.isBlocked;
      if (filter === "blocked") matchesFilter = user.isBlocked;

      return matchesSearch && matchesFilter;
    });
  }, [users, search, filter]);

  const statCards = [
    {
      label: "Total Users",
      value: stats.total,
      icon: Users,
      description: "Registered accounts",
    },
    {
      label: "Administrators",
      value: stats.admins,
      icon: ShieldCheck,
      description: "Admin accounts",
    },
    {
      label: "Customers",
      value: stats.customers,
      icon: UserRound,
      description: "Customer accounts",
    },
    {
      label: "Active Users",
      value: stats.active,
      icon: UserCheck,
      description: "Available accounts",
    },
  ];

  const filters = [
    { label: "All Users", value: "all" },
    { label: "Admins", value: "admin" },
    { label: "Customers", value: "customer" },
    { label: "Active", value: "active" },
    { label: "Blocked", value: "blocked" },
  ];

  return (
    <div className="min-h-screen bg-[#F8F3EF] px-4 py-6 sm:px-6 lg:px-10">

      {/* Header */}
      <div className="flex flex-col justify-between gap-5 mb-8 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={17} className="text-[#B88978]" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88978]">
              User Management
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-[#3D302C] sm:text-4xl">
            All Users
          </h1>

          <p className="mt-2 text-sm text-[#9A8176]">
            Manage and monitor your Crystal Beauty community.
          </p>
        </div>

        <button
          onClick={loadUsers}
          disabled={loading}
          className="flex items-center justify-center gap-2 self-start rounded-xl border border-[#E8DAD2] bg-white px-5 py-3 text-sm font-medium text-[#806B62] shadow-sm transition hover:border-[#B88978] hover:text-[#B88978] disabled:opacity-50 sm:self-center"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh Users
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 mb-8 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-[#806B62]">
                    {stat.label}
                  </p>
                  <h2 className="mt-2 text-3xl font-semibold text-[#3D302C]">
                    {stat.value}
                  </h2>
                  <p className="mt-1 text-xs text-[#A38B80]">
                    {stat.description}
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8F3EF] text-[#B88978]">
                  <Icon size={23} strokeWidth={1.7} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Blocked Users Information */}
      <div className="mb-6 flex items-center gap-3 rounded-xl border border-[#E8DAD2] bg-[#F1E6E0] px-4 py-3">
        <UserX size={19} className="shrink-0 text-[#9A765F]" />
        <p className="text-sm text-[#806B62]">
          <span className="font-semibold text-[#5C4840]">
            {stats.blocked} blocked users
          </span>{" "}
          are currently in your system.
        </p>
      </div>

      {/* Main Table Card */}
      <div className="overflow-hidden rounded-2xl border border-[#E8DAD2] bg-white shadow-sm">

        {/* Search and Filters */}
        <div className="border-b border-[#F0E7E2] p-5 sm:p-6">

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <h2 className="font-semibold text-[#3D302C]">
                User Directory
              </h2>
              <p className="mt-1 text-xs text-[#A38B80]">
                {filteredUsers.length} of {users.length} users displayed
              </p>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B7A49A]"
              />

              <input
                type="text"
                placeholder="Search name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-[#E8DAD2] bg-[#FFFCFA] py-3 pl-11 pr-4 text-sm text-[#3D302C] outline-none transition placeholder:text-[#B7A49A] focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10"
              />
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2 pb-1 mt-5 overflow-x-auto">
            {filters.map((item) => (
              <button
                key={item.value}
                onClick={() => setFilter(item.value)}
                className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition ${
                  filter === item.value
                    ? "bg-[#B88978] text-white shadow-sm"
                    : "border border-[#E8DAD2] bg-[#FFFCFA] text-[#806B62] hover:border-[#B88978] hover:text-[#B88978]"
                }`}
              >
                {item.label}
                {item.value === "blocked" && (
                  <span className="ml-2 opacity-80">
                    {stats.blocked}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="flex items-center gap-3 p-4 m-5 text-sm text-red-700 border border-red-200 rounded-xl bg-red-50">
            <AlertCircle size={19} />
            <span>{error}</span>
            <button
              onClick={loadUsers}
              className="ml-auto font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center">
            <LoaderCircle
              size={35}
              className="animate-spin text-[#B88978]"
            />
            <p className="mt-4 text-sm text-[#9A8176]">
              Loading users...
            </p>
          </div>
        ) : !error && filteredUsers.length === 0 ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center px-5 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F8F3EF] text-[#B88978]">
              <Users size={29} />
            </div>

            <h3 className="mt-4 font-semibold text-[#3D302C]">
              No users found
            </h3>

            <p className="mt-2 text-sm text-[#9A8176]">
              Try changing your search or filter.
            </p>
          </div>
        ) : !error ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">

              <thead>
                <tr className="bg-[#FBF8F6] text-[11px] font-semibold uppercase tracking-wider text-[#9A8176]">
                  <th className="px-6 py-4">User Profile</th>
                  <th className="px-6 py-4">Email Address</th>
                  <th className="px-6 py-4">Account Type</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F3EBE6]">
                {filteredUsers.map((user, index) => {
                  const fullName =
                    `${user.firstName || ""} ${user.lastName || ""}`.trim() ||
                    "Unnamed User";

                  return (
                    <tr
                      key={user._id || user.email || index}
                      className="transition hover:bg-[#FFFCFA]"
                    >
                      {/* Profile */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#E8DAD2] bg-[#F1E6E0]">
                            {user.profilePicture ? (
                              <img
                                src={user.profilePicture}
                                alt={fullName}
                                className="object-cover w-full h-full"
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-[#B88978]">
                                <CircleUserRound size={24} />
                              </div>
                            )}
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-[#3D302C]">
                              {fullName}
                            </p>
                            <p className="mt-1 text-xs text-[#A38B80]">
                              Customer #{index + 1}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-[#806B62]">
                          <Mail size={15} className="text-[#B88978]" />
                          {user.email}
                        </div>
                      </td>

                      {/* Account Type */}
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                            user.type === "admin"
                              ? "bg-[#F1E6E0] text-[#8D6655]"
                              : "bg-[#F8F3EF] text-[#806B62]"
                          }`}
                        >
                          {user.type === "admin" ? (
                            <ShieldCheck size={13} />
                          ) : (
                            <UserRound size={13} />
                          )}

                          {user.type || "Customer"}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        {user.isBlocked ? (
                          <span className="inline-flex items-center gap-2 rounded-full bg-[#FCECE9] px-3 py-1.5 text-xs font-semibold text-[#B66B5E]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#B66B5E]" />
                            Blocked
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-2 rounded-full bg-[#EDF3ED] px-3 py-1.5 text-xs font-semibold text-[#69866D]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#69866D]" />
                            Active
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : null}

        {/* Footer */}
        {!loading && !error && filteredUsers.length > 0 && (
          <div className="flex flex-col justify-between gap-2 border-t border-[#F0E7E2] bg-[#FFFCFA] px-6 py-4 text-xs text-[#9A8176] sm:flex-row sm:items-center">
            <span>
              Showing {filteredUsers.length} users
            </span>

            <span className="flex items-center gap-1.5">
              <Shield size={13} className="text-[#B88978]" />
              Crystal Beauty Admin Panel
            </span>
          </div>
        )}

      </div>
    </div>
  );
}
