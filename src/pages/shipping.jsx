import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import axios from "axios";
import CartCard from "../components/cartCard";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Phone,
  User,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Sparkles,
} from "lucide-react";

export default function ShippingPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const cart = location.state?.items;

  const [total, setTotal] = useState(0);
  const [labeledTotal, setLabeledTotal] = useState(0);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const [loadingQuote, setLoadingQuote] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);

  const API_URL = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    if (!cart || cart.length === 0) {
      toast.error("Your cart is empty.");
      navigate("/cart", { replace: true });
      return;
    }

    let active = true;

    setLoadingQuote(true);

    axios
      .post(`${API_URL}/api/orders/quote`, {
        orderedItems: cart,
      })
      .then((res) => {
        if (!active) return;

        if (res.data.total != null) {
          setTotal(Number(res.data.total) || 0);
          setLabeledTotal(
            Number(res.data.labeledTotal ?? res.data.total) || 0
          );
        }
      })
      .catch((err) => {
        if (!active) return;

        toast.error("Failed to fetch order quote. Please try again.");
        console.error(err);
      })
      .finally(() => {
        if (active) setLoadingQuote(false);
      });

    return () => {
      active = false;
    };
  }, [cart, navigate, API_URL]);

  const formatPrice = (price) =>
    `LKR ${Number(price || 0).toLocaleString("en-LK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const savings = Math.max(0, labeledTotal - total);

  function validateInputs() {
    if (!name.trim()) {
      toast.error("Please enter your name.");
      return false;
    }

    if (!address.trim()) {
      toast.error("Please enter your address.");
      return false;
    }

    if (!/^\d{10}$/.test(phone.trim())) {
      toast.error("Please enter a valid 10-digit phone number.");
      return false;
    }

    return true;
  }

  async function createOrder() {
    if (placingOrder || loadingQuote) return;

    if (!validateInputs()) return;

    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("You must be logged in to place an order.");
      return;
    }

    try {
      setPlacingOrder(true);

      await axios.post(
        `${API_URL}/api/orders`,
        {
          orderedItems: cart,
          name: name.trim(),
          address: address.trim(),
          phone: phone.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Order placed successfully!");
      navigate("/orders", { replace: true });

    } catch (err) {
      toast.error(
        err.response?.data?.message ||
        "Failed to place order. Please try again."
      );

      console.error("Order creation error:", err);

    } finally {
      setPlacingOrder(false);
    }
  }

  if (!cart || cart.length === 0) return null;

  return (
    <main className="min-h-screen bg-[#F8F3EF] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">

      <div className="mx-auto max-w-[1250px]">

        {/* ======================================
            HEADER
        ====================================== */}

        <div className="mb-10">

          <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.3em] text-[#9A765F]">
            <span className="h-px w-8 bg-[#B88978]" />
            COMPLETE YOUR ORDER
          </div>

          <h1 className="text-3xl font-semibold text-[#3D302C] sm:text-4xl lg:text-5xl">
            Shipping Details
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#806B62]">
            Just a few more details before your favourite beauty
            essentials make their way to you.
          </p>

        </div>

        {/* ======================================
            CHECKOUT STEPS
        ====================================== */}

        <div className="mb-10 flex items-center gap-3 rounded-xl border border-[#E8DAD2] bg-white p-5">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B88978] text-white">
            <ShoppingBag size={18} />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#3D302C]">
              Your order
            </p>
            <p className="text-xs text-[#9A8176]">
              {cart.length} {cart.length === 1 ? "item" : "items"} selected
            </p>
          </div>

          <div className="mx-3 h-px flex-1 bg-[#E8DAD2]" />

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5E8E3] text-[#9A765F]">
            <MapPin size={18} />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#3D302C]">
              Delivery
            </p>
            <p className="text-xs text-[#9A8176]">
              Your details
            </p>
          </div>

        </div>

        {/* ======================================
            MAIN CONTENT
        ====================================== */}

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_390px]">

          {/* ======================================
              SHIPPING FORM
          ====================================== */}

          <section className="overflow-hidden rounded-2xl border border-[#E8DAD2] bg-white shadow-sm">

            <div className="border-b border-[#E8DAD2] px-6 py-6 sm:px-8">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F8F3EF] text-[#B88978]">
                  <MapPin size={21} />
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-[#3D302C]">
                    Delivery Information
                  </h2>
                  <p className="mt-1 text-xs text-[#9A8176]">
                    Enter the details for your delivery.
                  </p>
                </div>

              </div>

            </div>

            <div className="p-6 space-y-6 sm:p-8">

              {/* Name */}

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3D302C]">
                  <User size={16} className="text-[#B88978]" />
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  className="w-full rounded-xl border border-[#E8DAD2] bg-[#FCFAF8] px-4 py-3.5 text-sm text-[#3D302C] outline-none transition placeholder:text-[#B5A49B] focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10"
                />
              </div>

              {/* Address */}

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3D302C]">
                  <MapPin size={16} className="text-[#B88978]" />
                  Delivery Address
                </label>

                <textarea
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter your complete delivery address"
                  rows={4}
                  autoComplete="street-address"
                  className="w-full resize-none rounded-xl border border-[#E8DAD2] bg-[#FCFAF8] px-4 py-3.5 text-sm text-[#3D302C] outline-none transition placeholder:text-[#B5A49B] focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10"
                />
                <p className="mt-2 text-xs text-[#9A8176]">
                  Include your city and any useful delivery instructions.
                </p>
              </div>

              {/* Phone */}

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#3D302C]">
                  <Phone size={16} className="text-[#B88978]" />
                  Phone Number
                </label>

                <input
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  placeholder="07XXXXXXXX"
                  autoComplete="tel"
                  maxLength={10}
                  className="w-full rounded-xl border border-[#E8DAD2] bg-[#FCFAF8] px-4 py-3.5 text-sm text-[#3D302C] outline-none transition placeholder:text-[#B5A49B] focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10"
                />

                <p className="mt-2 text-xs text-[#9A8176]">
                  Enter a 10-digit phone number.
                </p>
              </div>

              {/* Note */}

              <div className="rounded-xl bg-[#F8F3EF] p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={19}
                    className="mt-0.5 shrink-0 text-[#B88978]"
                  />
                  <p className="text-xs leading-6 text-[#806B62]">
                    Please make sure your delivery information is correct.
                    We will use these details to process your order.
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* ======================================
              ORDER SUMMARY
          ====================================== */}

          <aside className="lg:sticky lg:top-8">

            <section className="overflow-hidden rounded-2xl border border-[#E8DAD2] bg-white shadow-sm">

              <div className="bg-[#3D302C] px-6 py-6">

                <div className="mb-2 flex items-center gap-2 text-[#D7B89D]">
                  <Sparkles size={17} />
                  <span className="text-[10px] font-semibold tracking-[0.25em]">
                    CRYSTAL BEAUTY
                  </span>
                </div>

                <h2 className="text-2xl font-semibold text-white">
                  Order Summary
                </h2>

                <p className="mt-2 text-xs text-white/60">
                  Review your selected beauty essentials.
                </p>

              </div>

              <div className="p-6">

                {/* Products */}

                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-sm font-semibold text-[#3D302C]">
                    Selected Products
                  </h3>

                  <span className="rounded-full bg-[#F8F3EF] px-3 py-1.5 text-xs font-semibold text-[#9A765F]">
                    {cart.length} ITEMS
                  </span>
                </div>

                <div className="max-h-[360px] space-y-3 overflow-y-auto pr-1">

                  {cart.map((item) => (
                    <CartCard
                      key={item.productId}
                      productId={item.productId}
                      qty={item.qty}
                      readOnly
                    />
                  ))}

                </div>

                <div className="my-6 border-t border-dashed border-[#E8DAD2]" />

                {/* Price details */}

                <div className="space-y-4">

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-[#806B62]">
                      Original Price
                    </span>
                    <span className="font-medium text-[#3D302C]">
                      {formatPrice(labeledTotal)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-[#806B62]">
                      Discount
                    </span>
                    <span className="font-semibold text-[#B88978]">
                      - {formatPrice(savings)}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-[#806B62]">
                      Delivery
                    </span>
                    <span className="text-xs text-[#9A8176]">
                      Calculated separately
                    </span>
                  </div>

                </div>

                <div className="my-6 border-t border-dashed border-[#E8DAD2]" />

                {/* Grand total */}

                <div className="flex items-center justify-between gap-3">

                  <div>
                    <p className="text-sm font-semibold text-[#3D302C]">
                      Grand Total
                    </p>
                    <p className="mt-1 text-xs text-[#9A8176]">
                      Excluding delivery
                    </p>
                  </div>

                  <p className="text-xl font-bold text-[#3D302C]">
                    {loadingQuote ? "Calculating..." : formatPrice(total)}
                  </p>

                </div>

                {savings > 0 && !loadingQuote && (
                  <div className="mt-5 rounded-lg bg-[#F8F3EF] px-4 py-3 text-center">
                    <p className="text-xs font-medium text-[#9A765F]">
                      You save {formatPrice(savings)} on this order!
                    </p>
                  </div>
                )}

                {/* Checkout button */}

                <button
                  onClick={createOrder}
                  disabled={placingOrder || loadingQuote}
                  className="group mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-[#B88978] px-5 py-4 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:bg-[#9A765F] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {placingOrder
                    ? "PLACING YOUR ORDER..."
                    : loadingQuote
                    ? "CALCULATING TOTAL..."
                    : "PLACE MY ORDER"}

                  {!placingOrder && !loadingQuote && (
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  )}
                </button>

                <p className="mt-4 text-center text-[11px] leading-5 text-[#9A8176]">
                  Please check your delivery details before placing your order.
                </p>

              </div>
            </section>

            {/* Delivery information */}

            <div className="mt-5 rounded-2xl border border-[#E8DAD2] bg-white p-5">

              <div className="flex items-center gap-3">
                <Truck size={20} className="text-[#B88978]" />
                <div>
                  <p className="text-sm font-semibold text-[#3D302C]">
                    Delivery Information
                  </p>
                  <p className="mt-1 text-xs text-[#806B62]">
                    Delivery charges are handled separately.
                  </p>
                </div>
              </div>

            </div>

          </aside>

        </div>

        {/* ======================================
            BACK TO CART
        ====================================== */}

        <button
          onClick={() => navigate("/cart")}
          className="mt-8 flex items-center gap-2 text-sm font-medium text-[#9A765F] transition hover:text-[#B88978]"
        >
          <ArrowLeft size={17} />
          Back to Shopping Cart
        </button>

        <div className="mt-12 text-center">
          <p className="text-xs font-medium tracking-[0.25em] text-[#9A8176]">
            THANK YOU FOR CHOOSING CRYSTAL BEAUTY
          </p>
        </div>

      </div>
    </main>
  );
}
