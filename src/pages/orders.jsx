import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  Package,
  CalendarDays,
  ShoppingBag,
  ArrowRight,
  X,
  MapPin,
  Phone,
  User,
  FileText,
  Clock,
  CheckCircle2,
  Truck,
  PackageCheck,
  XCircle,
  RefreshCw,
} from "lucide-react";

const API_URL = import.meta.env.VITE_BACKEND_URL;

const formatPrice = (amount) =>
  `LKR ${Number(amount || 0).toLocaleString("en-LK", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const getStatusStyle = (status) => {
  const value = status?.toLowerCase();

  const styles = {
    completed: {
      color: "text-emerald-700",
      bg: "bg-emerald-50",
      icon: CheckCircle2,
    },
    delivered: {
      color: "text-emerald-700",
      bg: "bg-emerald-50",
      icon: PackageCheck,
    },
    preparing: {
      color: "text-amber-700",
      bg: "bg-amber-50",
      icon: Package,
    },
    paused: {
      color: "text-orange-700",
      bg: "bg-orange-50",
      icon: Clock,
    },
    pended: {
      color: "text-orange-700",
      bg: "bg-orange-50",
      icon: Clock,
    },
    cancelled: {
      color: "text-red-700",
      bg: "bg-red-50",
      icon: XCircle,
    },
  };

  return (
    styles[value] || {
      color: "text-stone-600",
      bg: "bg-stone-100",
      icon: Package,
    }
  );
};

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setOrders([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const response = await axios.get(`${API_URL}/api/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Fetch orders error:", error);
      toast.error("Unable to load your orders. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const calculateTotal = (items = []) =>
    items.reduce(
      (total, item) =>
        total + Number(item.price || 0) * Number(item.quantity || 0),
      0
    );

  const getTotalItems = (items = []) =>
    items.reduce((total, item) => total + Number(item.quantity || 0), 0);

  const completedOrders = orders.filter((order) =>
    ["completed", "delivered"].includes(order.status?.toLowerCase())
  ).length;

  const pendingOrders = orders.filter((order) =>
    ["preparing", "paused", "pended"].includes(order.status?.toLowerCase())
  ).length;

  return (
    <div className="min-h-screen bg-[#F8F3EF] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium tracking-[0.2em] text-[#B88978] uppercase">
            <span className="h-px w-8 bg-[#B88978]" />
            Your Shopping Journey
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-serif text-4xl text-[#3D302C] sm:text-5xl">
                My Orders
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#806B62] sm:text-base">
                Keep track of your purchases and explore the details of your
                Crystal Beauty orders.
              </p>
            </div>

            <button
              onClick={fetchOrders}
              disabled={loading}
              className="flex w-fit items-center gap-2 rounded-full border border-[#E8DAD2] bg-white px-5 py-3 text-sm font-medium text-[#6F5549] transition hover:border-[#B88978] hover:text-[#B88978] disabled:opacity-50"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
              Refresh Orders
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 mb-8 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#9A8176]">Total Orders</p>
                <h2 className="mt-2 text-3xl font-semibold text-[#3D302C]">
                  {orders.length}
                </h2>
              </div>
              <div className="rounded-xl bg-[#F8F3EF] p-3 text-[#B88978]">
                <ShoppingBag size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#9A8176]">Completed Orders</p>
                <h2 className="mt-2 text-3xl font-semibold text-[#3D302C]">
                  {completedOrders}
                </h2>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700">
                <PackageCheck size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#9A8176]">In Progress</p>
                <h2 className="mt-2 text-3xl font-semibold text-[#3D302C]">
                  {pendingOrders}
                </h2>
              </div>
              <div className="p-3 rounded-xl bg-amber-50 text-amber-700">
                <Truck size={23} />
              </div>
            </div>
          </div>
        </div>

        {/* Orders */}
        <div className="overflow-hidden rounded-2xl border border-[#E8DAD2] bg-white shadow-sm">
          <div className="border-b border-[#E8DAD2] px-6 py-5">
            <h2 className="font-serif text-2xl text-[#3D302C]">
              Order History
            </h2>
            <p className="mt-1 text-sm text-[#9A8176]">
              Select an order to view its details.
            </p>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#E8DAD2] border-t-[#B88978]" />
              <p className="mt-4 text-sm text-[#806B62]">
                Loading your orders...
              </p>
            </div>
          ) : orders.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-20 text-center">
              <div className="mb-5 rounded-full bg-[#F8F3EF] p-6 text-[#B88978]">
                <ShoppingBag size={35} strokeWidth={1.5} />
              </div>

              <h3 className="font-serif text-2xl text-[#3D302C]">
                No Orders Yet
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-[#9A8176]">
                Your shopping journey starts here. Explore our beauty
                collection and find something special for yourself.
              </p>

              <a
                href="/products"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#B88978] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#9A765F]"
              >
                Explore Products
                <ArrowRight size={16} />
              </a>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead className="bg-[#FBF8F5] text-xs uppercase tracking-wider text-[#9A8176]">
                  <tr>
                    <th className="px-6 py-4 font-medium">Order ID</th>
                    <th className="px-6 py-4 font-medium">Date</th>
                    <th className="px-6 py-4 font-medium">Items</th>
                    <th className="px-6 py-4 font-medium">Total</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium text-right">Details</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0E7E1]">
                  {orders.map((order) => {
                    const status = getStatusStyle(order.status);
                    const StatusIcon = status.icon;

                    return (
                      <tr
                        key={order.orderId}
                        onClick={() => setSelectedOrder(order)}
                        className="cursor-pointer transition hover:bg-[#FDF9F6]"
                      >
                        <td className="px-6 py-5">
                          <span className="font-semibold text-[#3D302C]">
                            #{order.orderId}
                          </span>
                        </td>

                        <td className="px-6 py-5 text-sm text-[#806B62]">
                          {new Date(order.date).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>

                        <td className="px-6 py-5 text-sm text-[#806B62]">
                          {getTotalItems(order.orderedItems)} items
                        </td>

                        <td className="px-6 py-5 font-semibold text-[#3D302C]">
                          {formatPrice(calculateTotal(order.orderedItems))}
                        </td>

                        <td className="px-6 py-5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium capitalize ${status.bg} ${status.color}`}
                          >
                            <StatusIcon size={13} />
                            {order.status}
                          </span>
                        </td>

                        <td className="px-6 py-5 text-right">
                          <span className="inline-flex items-center gap-1 text-sm font-medium text-[#B88978]">
                            View
                            <ArrowRight size={15} />
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Order Details Modal */}
        {selectedOrder && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#211713]/60 p-4 backdrop-blur-sm"
            onClick={() => setSelectedOrder(null)}
          >
            <div
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#FDFBF9] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E8DAD2] bg-[#FDFBF9] px-6 py-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B88978]">
                    Crystal Beauty
                  </p>
                  <h2 className="mt-1 font-serif text-2xl text-[#3D302C]">
                    Order Details
                  </h2>
                  <p className="mt-1 text-xs text-[#9A8176]">
                    #{selectedOrder.orderId}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedOrder(null)}
                  className="rounded-full bg-[#F3EAE4] p-2 text-[#806B62] transition hover:bg-[#E8DAD2]"
                  aria-label="Close order details"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-7">

                {/* Status */}
                {(() => {
                  const status = getStatusStyle(selectedOrder.status);
                  const StatusIcon = status.icon;

                  return (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F8F3EF] p-4">
                      <div>
                        <p className="text-xs text-[#9A8176]">Order Status</p>
                        <p className="mt-1 font-medium capitalize text-[#3D302C]">
                          {selectedOrder.status}
                        </p>
                      </div>

                      <span
                        className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium capitalize ${status.bg} ${status.color}`}
                      >
                        <StatusIcon size={16} />
                        {selectedOrder.status}
                      </span>
                    </div>
                  );
                })()}

                {/* Customer Information */}
                <div>
                  <h3 className="mb-4 font-serif text-xl text-[#3D302C]">
                    Delivery Information
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <User size={18} className="mt-0.5 text-[#B88978]" />
                      <div>
                        <p className="text-xs text-[#9A8176]">Customer Name</p>
                        <p className="mt-1 text-sm font-medium text-[#3D302C]">
                          {selectedOrder.name}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone size={18} className="mt-0.5 text-[#B88978]" />
                      <div>
                        <p className="text-xs text-[#9A8176]">Phone Number</p>
                        <p className="mt-1 text-sm font-medium text-[#3D302C]">
                          {selectedOrder.phone}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 sm:col-span-2">
                      <MapPin size={18} className="mt-0.5 text-[#B88978]" />
                      <div>
                        <p className="text-xs text-[#9A8176]">Delivery Address</p>
                        <p className="mt-1 text-sm font-medium leading-6 text-[#3D302C]">
                          {selectedOrder.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <CalendarDays size={18} className="mt-0.5 text-[#B88978]" />
                      <div>
                        <p className="text-xs text-[#9A8176]">Order Date</p>
                        <p className="mt-1 text-sm font-medium text-[#3D302C]">
                          {new Date(selectedOrder.date).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <FileText size={18} className="mt-0.5 text-[#B88978]" />
                      <div>
                        <p className="text-xs text-[#9A8176]">Order Notes</p>
                        <p className="mt-1 text-sm font-medium text-[#3D302C]">
                          {selectedOrder.notes || "No additional notes"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ordered Products */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-xl text-[#3D302C]">
                      Ordered Products
                    </h3>
                    <span className="text-xs text-[#9A8176]">
                      {getTotalItems(selectedOrder.orderedItems)} items
                    </span>
                  </div>

                  <div className="space-y-3">
                    {(selectedOrder.orderedItems || []).map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-4 rounded-xl border border-[#E8DAD2] bg-white p-3"
                      >
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F8F3EF]">
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              className="object-cover w-full h-full"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-[#B88978]">
                              <Package size={25} />
                            </div>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="truncate font-medium text-[#3D302C]">
                            {item.name}
                          </h4>
                          <p className="mt-1 text-xs text-[#9A8176]">
                            {formatPrice(item.price)} × {item.quantity}
                          </p>
                          <p className="mt-2 text-sm font-semibold text-[#B88978]">
                            {formatPrice(
                              Number(item.price || 0) *
                                Number(item.quantity || 0)
                            )}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total */}
                <div className="rounded-xl bg-[#3D302C] p-5 text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#E8DAD2]">
                      Order Total
                    </span>
                    <span className="font-serif text-2xl text-[#E8DAD2]">
                      {formatPrice(
                        calculateTotal(selectedOrder.orderedItems)
                      )}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#C9B6AC]">
                    Product total based on the items in this order.
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end border-t border-[#E8DAD2] px-6 py-4">
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="rounded-full bg-[#B88978] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#9A765F]"
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
