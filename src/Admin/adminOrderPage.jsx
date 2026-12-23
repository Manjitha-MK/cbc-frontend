import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  Search,
  Eye,
  Pencil,
  Package,
  ShoppingBag,
  CalendarDays,
  X,
  MapPin,
  Phone,
  User,
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  Sparkles,
} from "lucide-react";

const statusStyles = {
  preparing: "bg-amber-50 text-amber-700 border-amber-200",
  cancelled: "bg-rose-50 text-rose-700 border-rose-200",
  delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
  completed: "bg-green-50 text-green-700 border-green-200",
  paused: "bg-gray-100 text-gray-600 border-gray-200",
  pended: "bg-orange-50 text-orange-700 border-orange-200",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [updateData, setUpdateData] = useState({
    status: "",
    notes: "",
  });
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setOrders(res.data);
      })
      .catch(() => {
        toast.error("Failed to fetch orders.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const calculateTotal = (items = []) =>
    items.reduce(
      (total, item) =>
        total + Number(item.price) * Number(item.quantity),
      0
    );

  const formatPrice = (amount) =>
    `LKR ${Number(amount).toLocaleString("en-LK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const formatDate = (date) =>
    date ? new Date(date).toLocaleDateString("en-GB") : "N/A";

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    setDetailModalVisible(true);
  };

  const handleUpdateOrder = (order) => {
    setSelectedOrder(order);
    setUpdateData({
      status: order.status,
      notes: order.notes || "",
    });
    setUpdateModalVisible(true);
  };

  const closeModals = () => {
    setSelectedOrder(null);
    setUpdateModalVisible(false);
    setDetailModalVisible(false);
  };

  const handleUpdate = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login again.");
      return;
    }

    if (!selectedOrder) return;

    setUpdating(true);

    try {
      await axios.put(
        `${import.meta.env.VITE_BACKEND_URL}/api/orders/${selectedOrder.orderId}`,
        {
          status: updateData.status,
          notes: updateData.notes,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Order updated successfully!");

      setOrders((prev) =>
        prev.map((order) =>
          order.orderId === selectedOrder.orderId
            ? {
                ...order,
                status: updateData.status,
                notes: updateData.notes,
              }
            : order
        )
      );

      closeModals();
    } catch {
      toast.error("Failed to update order.");
    } finally {
      setUpdating(false);
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      String(order.orderId || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      String(order.name || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "all" ||
      order.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  const totalRevenue = orders
    .filter((order) =>
      ["completed", "delivered"].includes(order.status)
    )
    .reduce(
      (sum, order) =>
        sum + calculateTotal(order.orderedItems || []),
      0
    );

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
      color: "bg-[#F4E9E3] text-[#B88978]",
    },
    {
      title: "Preparing",
      value: orders.filter((o) => o.status === "preparing").length,
      icon: Package,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Completed",
      value: orders.filter((o) =>
        ["completed", "delivered"].includes(o.status)
      ).length,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Revenue",
      value: formatPrice(totalRevenue),
      icon: Sparkles,
      color: "bg-[#F0E9DF] text-[#9A765F]",
    },
  ];

  const StatusBadge = ({ status }) => (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold capitalize ${
        statusStyles[status] || "bg-gray-100 text-gray-600 border-gray-200"
      }`}
    >
      {status || "Unknown"}
    </span>
  );

  return (
    <div className="min-h-full space-y-7 pb-8 text-[#3D302C]">

      {/* PAGE HEADING */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium tracking-widest text-[#B88978]">
            <Sparkles size={14} />
            CRYSTAL BEAUTY STORE
          </div>

          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Order Management
          </h1>

          <p className="mt-2 text-sm text-[#9A8176]">
            Manage customer orders and track their progress.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[#E8DAD2] bg-white px-4 py-3 text-sm text-[#9A765F]">
          <CalendarDays size={17} />
          {new Date().toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#907A70]">
                  {stat.title}
                </p>

                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={20} />
                </div>
              </div>

              <h3 className="mt-5 text-2xl font-semibold text-[#3D302C]">
                {stat.value}
              </h3>
            </div>
          );
        })}
      </div>

      {/* ORDERS TABLE */}
      <div className="overflow-hidden rounded-2xl border border-[#E8DAD2] bg-white shadow-sm">

        <div className="flex flex-col gap-4 border-b border-[#F0E5DF] p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold">
              Recent Orders
            </h2>
            <p className="mt-1 text-xs text-[#A38B80]">
              View and manage all customer purchases.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B89B8E]"
              />

              <input
                type="text"
                placeholder="Search orders or customers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-[#E8DAD2] bg-[#FDFBF9] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#B88978] sm:w-64"
              />
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="rounded-xl border border-[#E8DAD2] bg-[#FDFBF9] px-4 py-2.5 text-sm text-[#6F5B53] outline-none focus:border-[#B88978]"
            >
              <option value="all">All Status</option>
              <option value="preparing">Preparing</option>
              <option value="cancelled">Cancelled</option>
              <option value="delivered">Delivered</option>
              <option value="completed">Completed</option>
              <option value="paused">Paused</option>
              <option value="pended">Pended</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#E8DAD2] border-t-[#B88978]" />
            <p className="mt-4 text-sm text-[#9A8176]">
              Loading orders...
            </p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
            <div className="rounded-full bg-[#F8F3EF] p-5 text-[#B88978]">
              <ShoppingBag size={30} />
            </div>
            <h3 className="mt-4 font-semibold">
              No orders found
            </h3>
            <p className="mt-2 text-sm text-[#A38B80]">
              Try changing your search or filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="bg-[#FAF6F3]">
                <tr className="text-xs uppercase tracking-wider text-[#9A8176]">
                  <th className="px-6 py-4 font-semibold">Order ID</th>
                  <th className="px-6 py-4 font-semibold">Customer</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Total</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F2E9E4]">
                {filteredOrders.map((order) => (
                  <tr
                    key={order.orderId}
                    className="transition hover:bg-[#FDF9F6]"
                  >
                    <td className="px-6 py-5">
                      <span className="font-semibold text-[#9A765F]">
                        #{order.orderId}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <p className="font-medium">
                        {order.name || "Customer"}
                      </p>
                      <p className="mt-1 text-xs text-[#A38B80]">
                        {order.orderedItems?.length || 0} items
                      </p>
                    </td>

                    <td className="px-6 py-5 text-sm text-[#806B62]">
                      {formatDate(order.date)}
                    </td>

                    <td className="px-6 py-5 font-semibold">
                      {formatPrice(calculateTotal(order.orderedItems || []))}
                    </td>

                    <td className="px-6 py-5">
                      <StatusBadge status={order.status} />
                    </td>

                    <td className="px-6 py-5">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleViewDetails(order)}
                          title="View details"
                          className="rounded-lg border border-[#E8DAD2] p-2.5 text-[#9A765F] transition hover:bg-[#F4E9E3] hover:text-[#B88978]"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() => handleUpdateOrder(order)}
                          title="Update order"
                          className="rounded-lg bg-[#B88978] p-2.5 text-white transition hover:bg-[#9F7163]"
                        >
                          <Pencil size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && filteredOrders.length > 0 && (
          <div className="border-t border-[#F0E5DF] bg-[#FDFBF9] px-6 py-4 text-xs text-[#9A8176]">
            Showing {filteredOrders.length} of {orders.length} orders
          </div>
        )}
      </div>

      {/* DETAILS MODAL */}
      {detailModalVisible && selectedOrder && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#3D302C]/40 p-4 backdrop-blur-sm"
          onClick={closeModals}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#F8F3EF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E8DAD2] bg-[#F8F3EF] p-6">
              <div>
                <p className="text-xs tracking-widest text-[#B88978]">
                  CRYSTAL BEAUTY
                </p>
                <h2 className="mt-1 text-xl font-semibold">
                  Order Details
                </h2>
              </div>

              <button
                onClick={closeModals}
                className="rounded-full bg-[#E8DAD2] p-2 text-[#806B62] hover:bg-[#B88978] hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-6">

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8DAD2] bg-white p-4">
                <div>
                  <p className="text-xs text-[#A38B80]">Order ID</p>
                  <p className="mt-1 font-semibold text-[#9A765F]">
                    #{selectedOrder.orderId}
                  </p>
                </div>
                <StatusBadge status={selectedOrder.status} />
              </div>

              <div>
                <h3 className="mb-4 font-semibold">Customer Information</h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex gap-3 p-4 bg-white rounded-xl">
                    <User className="shrink-0 text-[#B88978]" size={19} />
                    <div>
                      <p className="text-xs text-[#A38B80]">Customer</p>
                      <p className="mt-1 text-sm font-medium">
                        {selectedOrder.name}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 p-4 bg-white rounded-xl">
                    <Phone className="shrink-0 text-[#B88978]" size={19} />
                    <div>
                      <p className="text-xs text-[#A38B80]">Phone</p>
                      <p className="mt-1 text-sm font-medium">
                        {selectedOrder.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 p-4 bg-white rounded-xl sm:col-span-2">
                    <MapPin className="shrink-0 text-[#B88978]" size={19} />
                    <div>
                      <p className="text-xs text-[#A38B80]">Delivery Address</p>
                      <p className="mt-1 text-sm font-medium">
                        {selectedOrder.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 p-4 bg-white rounded-xl sm:col-span-2">
                    <Clock className="shrink-0 text-[#B88978]" size={19} />
                    <div>
                      <p className="text-xs text-[#A38B80]">Order Date</p>
                      <p className="mt-1 text-sm font-medium">
                        {selectedOrder.date
                          ? new Date(selectedOrder.date).toLocaleString()
                          : "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="mb-4 font-semibold">Ordered Products</h3>

                <div className="space-y-3">
                  {(selectedOrder.orderedItems || []).map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 rounded-xl border border-[#E8DAD2] bg-white p-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 rounded-xl bg-[#F8F3EF] object-cover"
                      />

                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">
                          {item.name}
                        </p>
                        <p className="mt-1 text-xs text-[#A38B80]">
                          Quantity: {item.quantity}
                        </p>
                        <p className="mt-1 text-xs text-[#A38B80]">
                          {formatPrice(item.price)} each
                        </p>
                      </div>

                      <p className="text-sm font-semibold text-[#9A765F]">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex justify-between rounded-xl bg-[#E8DAD2]/60 p-4">
                  <span className="font-semibold">Order Total</span>
                  <span className="font-bold text-[#9A765F]">
                    {formatPrice(calculateTotal(selectedOrder.orderedItems || []))}
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-[#E8DAD2] bg-white p-4">
                <div className="flex items-center gap-2">
                  <FileText size={18} className="text-[#B88978]" />
                  <p className="font-semibold">Order Notes</p>
                </div>
                <p className="mt-2 text-sm text-[#806B62]">
                  {selectedOrder.notes || "No additional notes."}
                </p>
              </div>

              <button
                onClick={closeModals}
                className="w-full rounded-xl bg-[#B88978] py-3 font-semibold text-white transition hover:bg-[#9F7163]"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* UPDATE MODAL */}
      {updateModalVisible && selectedOrder && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#3D302C]/40 p-4 backdrop-blur-sm"
          onClick={closeModals}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-[#E8DAD2] bg-[#F8F3EF] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs tracking-widest text-[#B88978]">
                  ORDER MANAGEMENT
                </p>
                <h2 className="mt-1 text-xl font-semibold">
                  Update Order
                </h2>
                <p className="mt-1 text-xs text-[#A38B80]">
                  Order #{selectedOrder.orderId}
                </p>
              </div>

              <button
                onClick={closeModals}
                disabled={updating}
                className="rounded-full bg-[#E8DAD2] p-2 text-[#806B62] hover:bg-[#B88978] hover:text-white"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block mb-2 text-sm font-semibold">
                  Order Status
                </label>

                <select
                  value={updateData.status}
                  onChange={(e) =>
                    setUpdateData({
                      ...updateData,
                      status: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-[#E8DAD2] bg-white px-4 py-3 text-sm outline-none focus:border-[#B88978]"
                >
                  <option value="preparing">Preparing</option>
                  <option value="cancelled">Cancelled</option>
                  <option value="delivered">Delivered</option>
                  <option value="completed">Completed</option>
                  <option value="paused">Paused</option>
                  <option value="pended">Pended</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 text-sm font-semibold">
                  Order Notes
                </label>

                <textarea
                  value={updateData.notes}
                  onChange={(e) =>
                    setUpdateData({
                      ...updateData,
                      notes: e.target.value,
                    })
                  }
                  rows={4}
                  placeholder="Add notes about this order..."
                  className="w-full resize-none rounded-xl border border-[#E8DAD2] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#B88978]"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={closeModals}
                  disabled={updating}
                  className="flex-1 rounded-xl border border-[#E8DAD2] bg-white py-3 text-sm font-semibold text-[#806B62] hover:bg-[#E8DAD2]"
                >
                  Cancel
                </button>

                <button
                  onClick={handleUpdate}
                  disabled={updating}
                  className="flex-1 rounded-xl bg-[#B88978] py-3 text-sm font-semibold text-white transition hover:bg-[#9F7163] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {updating ? "Updating..." : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
