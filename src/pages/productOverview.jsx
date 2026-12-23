import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FaCartPlus,
  FaBolt,
  FaArrowLeft,
  FaTruckFast,
  FaShieldHeart,
  FaStar,
} from "react-icons/fa6";
import ProductNotFound from "./productNotFound";
import ImageSlider from "../components/imageSlider";
import { addToCart } from "../Utils/cartFunction";
import toast from "react-hot-toast";

export default function ProductOverview() {
  const { id: productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");

  const API_URL = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const controller = new AbortController();

    const fetchProduct = async () => {
      setStatus("loading");

      try {
        const res = await axios.get(
          `${API_URL}/api/products/${productId}`,
          { signal: controller.signal }
        );

        if (!res.data) {
          setStatus("not-found");
          return;
        }

        setProduct(res.data);
        setStatus("found");
      } catch (err) {
        if (err.name === "CanceledError") return;

        console.error("Product loading error:", err);

        if (err.response?.status === 404) {
          setStatus("not-found");
        } else {
          setStatus("error");
        }
      }
    };

    fetchProduct();

    return () => controller.abort();
  }, [productId, API_URL]);

  const onAddToCartClick = () => {
    if (!product) return;

    try {
      addToCart(product.productId);
      toast.success("Product added to your cart!");
    } catch (err) {
      console.error(err);
      toast.error("Unable to add product to cart.");
    }
  };

  const onBuyNow = () => {
    if (!product) return;

    navigate("/shipping", {
      state: {
        items: [
          {
            productId: product.productId,
            qty: 1,
          },
        ],
      },
    });
  };

  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString("en-LK");
  };

  // LOADING STATE
  if (status === "loading") {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F8F3EF]">
        <div className="relative w-14 h-14">
          <div className="absolute inset-0 rounded-full border-[3px] border-[#E8DAD2]" />
          <div className="absolute inset-0 rounded-full border-[3px] border-[#B88978] border-t-transparent animate-spin" />
        </div>

        <p className="mt-5 text-sm text-[#9A8176]">
          Preparing something beautiful...
        </p>
      </div>
    );
  }

  // NOT FOUND STATE
  if (status === "not-found") {
    return <ProductNotFound />;
  }

  // ERROR STATE
  if (status === "error") {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F8F3EF] px-5 text-center">
        <h2 className="font-serif text-3xl text-[#3D302C] mb-3">
          Unable to Load Product
        </h2>

        <p className="text-sm text-[#806B62] mb-7">
          Something went wrong while loading this product.
          Please try again.
        </p>

        <button
          onClick={() => navigate("/products")}
          className="px-8 py-3 rounded-full bg-[#3D302C] text-white text-sm hover:bg-[#5D4941] transition"
        >
          Explore Products
        </button>
      </div>
    );
  }

  if (!product) return <ProductNotFound />;

  const hasDiscount = Number(product.price) > Number(product.lastPrice);

  const discountPercentage = hasDiscount
    ? Math.round(
        ((Number(product.price) - Number(product.lastPrice)) /
          Number(product.price)) *
          100
      )
    : 0;

  return (
    <div className="min-h-screen bg-[#F8F3EF]">

      {/* BREADCRUMB */}
      <div className="max-w-[1400px] px-5 sm:px-8 lg:px-12 mx-auto">
        <div className="flex items-center gap-2 py-6 text-xs text-[#9A8176]">
          <button
            onClick={() => navigate("/")}
            className="hover:text-[#3D302C] transition"
          >
            Home
          </button>

          <span>/</span>

          <button
            onClick={() => navigate("/products")}
            className="hover:text-[#3D302C] transition"
          >
            Products
          </button>

          <span>/</span>

          <span className="text-[#3D302C] font-medium truncate">
            {product.productName}
          </span>
        </div>
      </div>

      {/* PRODUCT SECTION */}
      <section className="max-w-[1400px] px-5 sm:px-8 lg:px-12 mx-auto pb-16">

        <div className="grid items-start grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">

          {/* PRODUCT IMAGE */}
          <div className="relative">

            <div className="overflow-hidden bg-white border border-[#E8DAD2] rounded-[24px] p-3 sm:p-5">

              {hasDiscount && (
                <div className="absolute top-7 left-7 z-10 px-4 py-2 bg-[#3D302C] text-white text-[10px] font-semibold tracking-wider rounded-full shadow-md">
                  {discountPercentage}% OFF
                </div>
              )}

              <div className="overflow-hidden rounded-[18px]">
                <ImageSlider images={product.images || []} />
              </div>

            </div>

            <div className="grid grid-cols-3 gap-3 mt-5">

              <div className="flex flex-col items-center justify-center gap-2 py-4 bg-white rounded-xl border border-[#E8DAD2]">
                <FaShieldHeart className="text-lg text-[#B88978]" />
                <span className="text-[9px] sm:text-[10px] text-[#806B62] tracking-wide text-center">
                  Beauty & Care
                </span>
              </div>

              <div className="flex flex-col items-center justify-center gap-2 py-4 bg-white rounded-xl border border-[#E8DAD2]">
                <FaStar className="text-lg text-[#B88978]" />
                <span className="text-[9px] sm:text-[10px] text-[#806B62] tracking-wide text-center">
                  Curated Products
                </span>
              </div>

              <div className="flex flex-col items-center justify-center gap-2 py-4 bg-white rounded-xl border border-[#E8DAD2]">
                <FaTruckFast className="text-lg text-[#B88978]" />
                <span className="text-[9px] sm:text-[10px] text-[#806B62] tracking-wide text-center">
                  Convenient Shopping
                </span>
              </div>

            </div>
          </div>

          {/* PRODUCT DETAILS */}
          <div className="lg:sticky lg:top-28">

            <div className="mb-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-7 h-[1px] bg-[#B88978]" />
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#B88978]">
                  Crystal Beauty Collection
                </p>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#3D302C] leading-tight">
                {product.productName}
              </h1>

              {product.altNames?.length > 0 && (
                <p className="mt-3 text-sm text-[#9A8176] leading-6">
                  {product.altNames.join(" · ")}
                </p>
              )}
            </div>

            {/* PRICE */}
            <div className="py-6 border-y border-[#E8DAD2]">

              <div className="flex flex-wrap items-center gap-3">

                <span className="font-serif text-3xl text-[#3D302C]">
                  LKR {formatPrice(product.lastPrice)}
                </span>

                {hasDiscount && (
                  <>
                    <span className="text-lg text-[#B7A49A] line-through">
                      LKR {formatPrice(product.price)}
                    </span>

                    <span className="px-3 py-1 rounded-full bg-[#E8DAD2] text-[#9A765F] text-[10px] font-semibold">
                      Save {discountPercentage}%
                    </span>
                  </>
                )}

              </div>

              <p className="mt-2 text-xs text-[#9A8176]">
                Inclusive of applicable product pricing.
              </p>

            </div>

            {/* DESCRIPTION */}
            <div className="py-7">

              <h3 className="font-serif text-xl text-[#3D302C] mb-4">
                Product Details
              </h3>

              <p className="text-sm text-[#806B62] leading-8 whitespace-pre-line">
                {product.description || "Discover more about this product."}
              </p>

            </div>

            {/* PRODUCT ID */}
            <div className="flex items-center justify-between py-4 border-y border-[#E8DAD2]">
              <span className="text-xs text-[#9A8176]">
                Product Code
              </span>

              <span className="text-xs font-semibold tracking-wider text-[#5D4941]">
                {product.productId}
              </span>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-col gap-4 mt-8 sm:flex-row">

              <button
                onClick={onAddToCartClick}
                className="flex-1 flex items-center justify-center gap-3 py-4 rounded-full bg-[#3D302C] text-white text-xs font-semibold tracking-wider shadow-lg shadow-[#3D302C]/10 hover:bg-[#5D4941] hover:-translate-y-1 transition-all duration-300"
              >
                <FaCartPlus className="text-sm" />
                ADD TO CART
              </button>

              <button
                onClick={onBuyNow}
                className="flex-1 flex items-center justify-center gap-3 py-4 rounded-full border border-[#B88978] text-[#5D4941] text-xs font-semibold tracking-wider hover:bg-[#E8DAD2]/60 hover:-translate-y-1 transition-all duration-300"
              >
                BUY NOW
                <FaBolt className="text-sm" />
              </button>

            </div>

            {/* CONTINUE SHOPPING */}
            <button
              onClick={() => navigate("/products")}
              className="flex items-center gap-2 mt-7 text-xs text-[#9A8176] hover:text-[#3D302C] transition"
            >
              <FaArrowLeft className="text-[10px]" />
              Continue Shopping
            </button>

            {/* BRAND MESSAGE */}
            <div className="mt-9 p-5 bg-[#E8DAD2]/40 rounded-2xl">
              <p className="font-serif italic text-center text-lg text-[#5D4941]">
                "A little luxury, every day."
              </p>
              <p className="mt-2 text-[9px] text-center tracking-[0.2em] uppercase text-[#9A8176]">
                Crystal Beauty & Care
              </p>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
