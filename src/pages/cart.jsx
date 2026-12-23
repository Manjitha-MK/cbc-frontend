import { useEffect, useState } from "react";
import {
  loadCart,
  qtyChange,
  deleteItem,
  deleteCart,
} from "../Utils/cartFunction";
import CartCard from "../components/cartCard";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  ArrowRight,
  Trash2,
  ShieldCheck,
  Truck,
  Heart,
  Sparkles,
  ShoppingCart,
} from "lucide-react";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [labeledTotal, setLabeledTotal] = useState(0);
  const [loadingTotal, setLoadingTotal] = useState(false);

  const navigate = useNavigate();
  const email = localStorage.getItem("email");

  const API_URL = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const cartData = loadCart() || [];
    setCart(cartData);

    if (cartData.length > 0) {
      calculateTotals(cartData);
    }
  }, []);

  // Calculate cart totals using backend quote API
  const calculateTotals = async (cartItems) => {
    if (!cartItems || cartItems.length === 0) {
      setTotal(0);
      setLabeledTotal(0);
      return;
    }

    try {
      setLoadingTotal(true);

      const res = await axios.post(`${API_URL}/api/orders/quote`, {
        orderedItems: cartItems,
      });

      if (res.data.total != null) {
        const currentTotal = Number(res.data.total) || 0;
        const originalTotal =
          Number(res.data.labeledTotal ?? currentTotal) || 0;

        setTotal(currentTotal);
        setLabeledTotal(originalTotal);
      }
    } catch (error) {
      console.error("Error calculating totals:", error);
    } finally {
      setLoadingTotal(false);
    }
  };

  // Quantity update
  const handleQtyChange = (productId, newQty) => {
    qtyChange(productId, newQty);

    const updatedCart = loadCart() || [];
    setCart(updatedCart);
    calculateTotals(updatedCart);
  };

  // Delete one item
  const handleDeleteItem = (productId) => {
    deleteItem(productId);

    const updatedCart = loadCart() || [];
    setCart(updatedCart);
    calculateTotals(updatedCart);
  };

  // Clear entire cart
  const handleClearCart = () => {
    if (cart.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to remove all items from your cart?"
    );

    if (!confirmed) return;

    deleteCart();
    setCart([]);
    setTotal(0);
    setLabeledTotal(0);
  };

  // Checkout
  const onOrderCheckoutClick = () => {
    const cartItems = loadCart() || [];

    if (cartItems.length === 0) return;

    navigate("/shipping", {
      state: {
        items: cartItems,
      },
    });
  };

  const formatPrice = (price) =>
    `LKR ${Number(price || 0).toLocaleString("en-LK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const savings = Math.max(0, labeledTotal - total);

  return (
    <main className="min-h-screen bg-[#F8F3EF] px-3 py-10 sm:px-6 lg:px-8 lg:py-16">

      <div className="mx-auto max-w-[1400px]">

        {/* ======================================
            PAGE HEADER
        ====================================== */}

        <section className="mb-10">

          <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.3em] text-[#9A765F]">
            <span className="h-px w-8 bg-[#B88978]" />
            YOUR BEAUTY COLLECTION
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-[#3D302C] sm:text-4xl lg:text-5xl">
                Shopping Cart
              </h1>

              <p className="mt-3 text-sm leading-7 text-[#806B62] sm:text-base">
                Review your favourite beauty essentials before checkout.
              </p>
            </div>

            <div className="flex w-fit items-center gap-3 rounded-xl border border-[#E8DAD2] bg-white px-5 py-3">
              <ShoppingBag size={20} className="text-[#B88978]" />

              <div>
                <p className="text-xs text-[#9A8176]">
                  Your cart
                </p>
                <p className="text-sm font-semibold text-[#3D302C]">
                  {cart.length} {cart.length === 1 ? "Item" : "Items"}
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* ======================================
            CUSTOMER INFORMATION
        ====================================== */}

        {email && (
          <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-[#E8DAD2] bg-white px-5 py-4">

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8F3EF] text-[#B88978]">
              <Heart size={19} />
            </div>

            <div>
              <p className="text-xs text-[#9A8176]">
                Shopping account
              </p>
              <p className="break-all text-sm font-medium text-[#3D302C]">
                {email}
              </p>
            </div>

          </div>
        )}

        {/* ======================================
            EMPTY CART
        ====================================== */}

        {cart.length === 0 ? (

          <section className="rounded-2xl border border-[#E8DAD2] bg-white px-6 py-20 text-center shadow-sm">

            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#F8F3EF] text-[#B88978]">
              <ShoppingCart size={42} strokeWidth={1.3} />
            </div>

            <h2 className="text-2xl font-semibold text-[#3D302C]">
              Your Cart is Empty
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#806B62]">
              It looks like you haven't added anything to your cart yet.
              Discover our beauty collection and find something you love.
            </p>

            <button
              onClick={() => navigate("/products")}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#B88978] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#9A765F] hover:shadow-lg"
            >
              EXPLORE PRODUCTS
              <ArrowRight size={18} />
            </button>

          </section>

        ) : (

          /* ======================================
              CART CONTENT
          ====================================== */

          <div className="grid grid-cols-1 items-start gap-8 xl:grid-cols-[1fr_370px]">

            {/* Cart Table */}

            <section className="min-w-0 overflow-hidden rounded-2xl border border-[#E8DAD2] bg-white shadow-sm">

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DAD2] px-5 py-5 sm:px-7">

                <div>
                  <h2 className="text-lg font-semibold text-[#3D302C]">
                    Your Selected Items
                  </h2>
                  <p className="mt-1 text-xs text-[#9A8176]">
                    Your beauty favourites, all in one place.
                  </p>
                </div>

                <span className="rounded-full bg-[#F8F3EF] px-4 py-2 text-xs font-semibold text-[#9A765F]">
                  {cart.length} PRODUCTS
                </span>

              </div>

              <div className="overflow-x-auto">

                <table className="w-full min-w-[850px] border-collapse text-center">

                  <thead>
                    <tr className="bg-[#F8F3EF]">
                      {[
                        "Image",
                        "Product",
                        "Product ID",
                        "Quantity",
                        "Price",
                        "Total",
                        "Remove",
                      ].map((header) => (
                        <th
                          key={header}
                          className="whitespace-nowrap px-4 py-5 text-[10px] font-bold uppercase tracking-[0.15em] text-[#806B62]"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#E8DAD2]">

                    {cart.map((item) => (
                      <CartCard
                        key={item.productId}
                        productId={item.productId}
                        qty={item.qty}
                        onQtyChange={handleQtyChange}
                        onDelete={() =>
                          handleDeleteItem(item.productId)
                        }
                      />
                    ))}

                  </tbody>

                </table>

              </div>

              {/* Cart actions */}

              <div className="flex flex-col justify-between gap-4 border-t border-[#E8DAD2] px-5 py-5 sm:flex-row sm:items-center sm:px-7">

                <button
                  onClick={() => navigate("/products")}
                  className="flex items-center justify-center gap-2 text-sm font-medium text-[#9A765F] transition hover:text-[#B88978] sm:justify-start"
                >
                  <ArrowRight
                    size={17}
                    className="rotate-180"
                  />
                  Continue Shopping
                </button>

                <button
                  onClick={handleClearCart}
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#E8DAD2] px-5 py-3 text-sm font-medium text-[#9A8176] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={16} />
                  Clear Cart
                </button>

              </div>

            </section>

            {/* ======================================
                ORDER SUMMARY
            ====================================== */}

            <aside className="xl:sticky xl:top-8">

              <div className="overflow-hidden rounded-2xl border border-[#E8DAD2] bg-white shadow-sm">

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
                    A little beauty is on its way.
                  </p>

                </div>

                <div className="p-6 space-y-5">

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
                        Your Savings
                      </span>
                      <span className="font-semibold text-[#B88978]">
                        - {formatPrice(savings)}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3 text-sm">
                      <span className="text-[#806B62]">
                        Delivery
                      </span>
                      <span className="text-xs font-medium text-[#9A8176]">
                        Calculated at checkout
                      </span>
                    </div>

                  </div>

                  <div className="border-t border-dashed border-[#E8DAD2]" />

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
                      {formatPrice(total)}
                    </p>

                  </div>

                  {savings > 0 && (
                    <div className="rounded-lg bg-[#F8F3EF] px-4 py-3 text-center">
                      <p className="text-xs font-medium text-[#9A765F]">
                        You're saving {formatPrice(savings)} on this order!
                      </p>
                    </div>
                  )}

                  {/* Checkout */}

                  <button
                    onClick={onOrderCheckoutClick}
                    disabled={loadingTotal}
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#B88978] px-6 py-4 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:bg-[#9A765F] hover:shadow-lg disabled:cursor-wait disabled:opacity-60"
                  >
                    {loadingTotal ? "UPDATING TOTAL..." : "PROCEED TO CHECKOUT"}

                    {!loadingTotal && (
                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    )}
                  </button>

                  <p className="text-center text-[11px] leading-5 text-[#9A8176]">
                    Review your delivery details in the next step.
                  </p>

                </div>
              </div>

              {/* Trust information */}

              <div className="mt-5 space-y-3 rounded-2xl border border-[#E8DAD2] bg-white p-5">

                <div className="flex items-center gap-3">
                  <ShieldCheck
                    size={20}
                    className="shrink-0 text-[#B88978]"
                  />
                  <p className="text-xs text-[#806B62]">
                    Secure and convenient checkout
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Truck
                    size={20}
                    className="shrink-0 text-[#B88978]"
                  />
                  <p className="text-xs text-[#806B62]">
                    Delivery details available at checkout
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Heart
                    size={20}
                    className="shrink-0 text-[#B88978]"
                  />
                  <p className="text-xs text-[#806B62]">
                    Thank you for choosing Crystal Beauty
                  </p>
                </div>

              </div>

            </aside>

          </div>
        )}

        {/* ======================================
            BOTTOM BRAND MESSAGE
        ====================================== */}

        <div className="mt-12 text-center">
          <p className="text-xs font-medium tracking-[0.25em] text-[#9A8176]">
            BEAUTY BEGINS WITH SELF-CARE
          </p>
        </div>

      </div>
    </main>
  );
}
