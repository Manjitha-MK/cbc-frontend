import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Package,
  Users,
  Wallet,
  TrendingUp,
  ArrowUpRight,
  ArrowRight,
  RefreshCw,
  Sparkles,
  Clock,
  CheckCircle2,
  XCircle,
  Truck,
  ShoppingCart,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const API = import.meta.env.VITE_BACKEND_URL;

  async function loadDashboard() {
    setLoading(true);
    setError("");

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login to access dashboard information.");
      setOrders([]);
      setProducts([]);
      setUsers([]);
      setLoading(false);
      return;
    }

    const config = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    try {
      const results = await Promise.allSettled([
        axios.get(`${API}/api/orders`, config),
        axios.get(`${API}/api/products`),
        axios.get(`${API}/api/users`, config),
      ]);

      const [orderResult, productResult, userResult] = results;

      if (orderResult.status === "fulfilled") {
        const data = orderResult.value.data;
        setOrders(Array.isArray(data) ? data : []);
      } else {
        setOrders([]);
        console.error("Error loading orders:", orderResult.reason);
      }

      if (productResult.status === "fulfilled") {
        const data = productResult.value.data?.products;
        setProducts(Array.isArray(data) ? data : []);
      } else {
        setProducts([]);
        console.error("Error loading products:", productResult.reason);
      }

      if (userResult.status === "fulfilled") {
        const data =
          userResult.value.data?.users || userResult.value.data;
        setUsers(Array.isArray(data) ? data : []);
      } else {
        setUsers([]);
        console.error("Error loading users:", userResult.reason);
      }

      if (results.every((result) => result.status === "rejected")) {
        setError("Unable to load dashboard data. Please try again.");
      }
    } catch (err) {
      console.error("Dashboard error:", err);
      setError("Something went wrong while loading dashboard data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  // Order statistics
  const preparingOrders = orders.filter(
    (order) => order.status === "preparing"
  ).length;

  const completedOrders = orders.filter(
    (order) =>
      order.status === "completed" ||
      order.status === "delivered"
  ).length;

  const cancelledOrders = orders.filter(
    (order) => order.status === "cancelled"
  ).length;

  const pendingOrders = orders.filter(
    (order) =>
      order.status === "pended" ||
      order.status === "paused"
  ).length;

  // Revenue from completed/delivered orders
  const totalRevenue = orders
    .filter(
      (order) =>
        order.status === "completed" ||
        order.status === "delivered"
    )
    .reduce((total, order) => {
      const orderTotal = (order.orderedItems || []).reduce(
        (sum, item) =>
          sum + Number(item.price || 0) * Number(item.quantity || 0),
        0
      );

      return total + orderTotal;
    }, 0);

  const formatCurrency = (amount) =>
    `Rs. ${Number(amount).toLocaleString("en-LK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      description: "All customer orders",
      icon: ShoppingBag,
      link: "/admin/orders",
    },
    {
      title: "Total Products",
      value: products.length,
      description: "Products in collection",
      icon: Package,
      link: "/admin/products",
    },
    {
      title: "Total Customers",
      value: users.filter((user) => user.type !== "admin").length,
      description: "Registered customers",
      icon: Users,
      link: "/admin/users",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(totalRevenue),
      description: "Completed & delivered orders",
      icon: Wallet,
      link: "/admin/orders",
      currency: true,
    },
  ];

  const orderStatuses = [
    {
      title: "Preparing",
      count: preparingOrders,
      icon: Clock,
      color: "text-[#A77A57]",
      background: "bg-[#F6EDE5]",
    },
    {
      title: "Completed",
      count: completedOrders,
      icon: CheckCircle2,
      color: "text-[#71866E]",
      background: "bg-[#EDF3ED]",
    },
    {
      title: "Pending / Paused",
      count: pendingOrders,
      icon: Truck,
      color: "text-[#9A765F]",
      background: "bg-[#F1E6E0]",
    },
    {
      title: "Cancelled",
      count: cancelledOrders,
      icon: XCircle,
      color: "text-[#B66B5E]",
      background: "bg-[#FCECE9]",
    },
  ];

  function getStatusStyle(status) {
    const styles = {
      preparing: "bg-[#F6EDE5] text-[#A77A57]",
      completed: "bg-[#EDF3ED] text-[#71866E]",
      delivered: "bg-[#EDF3ED] text-[#71866E]",
      cancelled: "bg-[#FCECE9] text-[#B66B5E]",
      paused: "bg-[#F1E6E0] text-[#9A765F]",
      pended: "bg-[#F1E6E0] text-[#9A765F]",
    };

    return styles[status] || "bg-[#F8F3EF] text-[#806B62]";
  }

  function getOrderTotal(items = []) {
    return items.reduce(
      (sum, item) =>
        sum + Number(item.price || 0) * Number(item.quantity || 0),
      0
    );
  }

  function formatDate(date) {
    if (!date) return "—";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "—";

    return parsed.toLocaleDateString("en-LK", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  const recentOrders = [...orders]
    .sort((a, b) => {
      const dateA = new Date(a.date || 0).getTime();
      const dateB = new Date(b.date || 0).getTime();
      return dateB - dateA;
    })
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-[#F8F3EF] px-4 py-6 sm:px-6 lg:px-10">

      {/* Header */}
      <div className="flex flex-col justify-between gap-5 mb-8 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={17} className="text-[#B88978]" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88978]">
              Crystal Beauty Administration
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-[#3D302C] sm:text-4xl">
            Dashboard Overview
          </h1>

          <p className="mt-2 text-sm text-[#9A8176]">
            Welcome back! Here's what's happening with your store.
          </p>
        </div>

        <button
          onClick={loadDashboard}
          disabled={loading}
          className="flex items-center justify-center gap-2 self-start rounded-xl border border-[#E8DAD2] bg-white px-5 py-3 text-sm font-medium text-[#806B62] shadow-sm transition hover:border-[#B88978] hover:text-[#B88978] disabled:opacity-50 sm:self-center"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh Dashboard
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-3 p-4 mb-6 text-sm text-red-700 border border-red-200 rounded-xl bg-red-50">
          <AlertCircle size={19} />
          <span>{error}</span>
          <button
            onClick={loadDashboard}
            className="ml-auto font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className="flex min-h-[400px] flex-col items-center justify-center">
          <LoaderCircle
            size={38}
            className="animate-spin text-[#B88978]"
          />
          <p className="mt-4 text-sm text-[#9A8176]">
            Preparing your dashboard...
          </p>
        </div>
      ) : (
        <>
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 gap-4 mb-8 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="group rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-[#806B62]">
                        {stat.title}
                      </p>

                      <h2
                        className={`mt-3 font-semibold tracking-tight text-[#3D302C] ${
                          stat.currency
                            ? "text-xl sm:text-2xl"
                            : "text-3xl"
                        }`}
                      >
                        {stat.value}
                      </h2>

                      <p className="mt-2 text-xs text-[#A38B80]">
                        {stat.description}
                      </p>
                    </div>

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F8F3EF] text-[#B88978] transition group-hover:bg-[#F1E6E0]">
                      <Icon size={23} strokeWidth={1.7} />
                    </div>
                  </div>

                  <button
                    onClick={() => navigate(stat.link)}
                    className="mt-5 flex items-center gap-1 text-xs font-semibold text-[#B88978] transition hover:text-[#8D6655]"
                  >
                    View details
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Order Overview */}
          <section className="mb-8 rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm sm:p-7">

            <div className="flex flex-col justify-between gap-2 mb-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-semibold text-[#3D302C]">
                  Order Overview
                </h2>
                <p className="mt-1 text-xs text-[#A38B80]">
                  Monitor your current order activity.
                </p>
              </div>

              <button
                onClick={() => navigate("/admin/orders")}
                className="flex items-center gap-1 text-sm font-semibold text-[#B88978] hover:text-[#8D6655]"
              >
                View all orders
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {orderStatuses.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-4 rounded-xl border border-[#F0E7E2] bg-[#FFFCFA] p-4"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.background} ${item.color}`}
                    >
                      <Icon size={21} />
                    </div>

                    <div>
                      <p className="text-xs text-[#9A8176]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-2xl font-semibold text-[#3D302C]">
                        {item.count}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Recent Orders */}
          <section className="mb-8 overflow-hidden rounded-2xl border border-[#E8DAD2] bg-white shadow-sm">

            <div className="flex flex-col justify-between gap-3 border-b border-[#F0E7E2] p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <h2 className="text-lg font-semibold text-[#3D302C]">
                  Recent Orders
                </h2>
                <p className="mt-1 text-xs text-[#A38B80]">
                  Your latest customer purchases.
                </p>
              </div>

              <button
                onClick={() => navigate("/admin/orders")}
                className="flex items-center gap-2 self-start rounded-lg bg-[#F8F3EF] px-4 py-2.5 text-xs font-semibold text-[#9A765F] transition hover:bg-[#F1E6E0]"
              >
                Manage Orders
                <ArrowUpRight size={14} />
              </button>
            </div>

            {recentOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F8F3EF] text-[#B88978]">
                  <ShoppingBag size={25} />
                </div>

                <h3 className="mt-4 font-semibold text-[#3D302C]">
                  No orders yet
                </h3>

                <p className="mt-2 text-sm text-[#9A8176]">
                  New customer orders will appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left">

                  <thead>
                    <tr className="bg-[#FBF8F6] text-[11px] font-semibold uppercase tracking-wider text-[#9A8176]">
                      <th className="px-6 py-4">Order ID</th>
                      <th className="px-6 py-4">Customer</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#F3EBE6]">
                    {recentOrders.map((order, index) => (
                      <tr
                        key={order.orderId || index}
                        className="transition hover:bg-[#FFFCFA]"
                      >
                        <td className="px-6 py-4">
                          <span className="text-sm font-semibold text-[#9A765F]">
                            #{order.orderId || "—"}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <p className="text-sm font-medium text-[#3D302C]">
                            {order.name || "Customer"}
                          </p>
                        </td>

                        <td className="px-6 py-4 text-sm text-[#806B62]">
                          {formatDate(order.date)}
                        </td>

                        <td className="px-6 py-4 text-sm font-semibold text-[#3D302C]">
                          {formatCurrency(getOrderTotal(order.orderedItems || []))}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${getStatusStyle(order.status)}`}
                          >
                            {order.status || "Unknown"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>
            )}
          </section>

          {/* Quick Access */}
          <section>
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-[#3D302C]">
                Quick Access
              </h2>
              <p className="mt-1 text-xs text-[#A38B80]">
                Manage your store from one place.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

              <button
                onClick={() => navigate("/admin/products")}
                className="group flex items-center justify-between rounded-2xl border border-[#E8DAD2] bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8F3EF] text-[#B88978]">
                    <Package size={23} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#3D302C]">
                      Products
                    </h3>
                    <p className="mt-1 text-xs text-[#9A8176]">
                      Manage your collection
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={19}
                  className="text-[#B88978] transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <button
                onClick={() => navigate("/admin/orders")}
                className="group flex items-center justify-between rounded-2xl border border-[#E8DAD2] bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8F3EF] text-[#B88978]">
                    <ShoppingCart size={23} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#3D302C]">
                      Orders
                    </h3>
                    <p className="mt-1 text-xs text-[#9A8176]">
                      Track customer purchases
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={19}
                  className="text-[#B88978] transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <button
                onClick={() => navigate("/admin/users")}
                className="group flex items-center justify-between rounded-2xl border border-[#E8DAD2] bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8F3EF] text-[#B88978]">
                    <Users size={23} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#3D302C]">
                      Users
                    </h3>
                    <p className="mt-1 text-xs text-[#9A8176]">
                      View registered users
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={19}
                  className="text-[#B88978] transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

            </div>
          </section>

          {/* Footer note */}
          <div className="mt-8 flex items-center justify-center gap-2 pb-4 text-xs text-[#A38B80]">
            <Sparkles size={13} className="text-[#B88978]" />
            <span>Managing beauty, one detail at a time.</span>
          </div>
        </>
      )}
    </div>
  );
}
