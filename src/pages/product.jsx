import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaMagnifyingGlass, FaXmark, FaStar } from "react-icons/fa6";
import Productcard from "../components/productCard";

export default function ProductPage() {
  const [products, setProducts] = useState([]);
  const [loadingStatus, setLoadingStatus] = useState("loading");
  const [query, setQuery] = useState("");

  const API_URL = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      setLoadingStatus("loading");

      try {
        const url = query.trim()
          ? `${API_URL}/api/products/search/${encodeURIComponent(query.trim())}`
          : `${API_URL}/api/products`;

        const res = await axios.get(url, {
          signal: controller.signal,
        });

        const result = res.data.products || res.data;

        setProducts(Array.isArray(result) ? result : []);
        setLoadingStatus("loaded");
      } catch (err) {
        if (err.name === "CanceledError") return;

        console.error(err);
        setLoadingStatus("error");
        toast.error("Unable to load products. Please try again.");
      }
    };

    // Debounce search requests
    const timer = setTimeout(fetchProducts, query ? 350 : 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, API_URL]);

  const clearSearch = () => {
    setQuery("");
  };

  return (
    <div className="min-h-screen bg-[#F8F3EF]">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#3D302C] py-16 sm:py-20">

        <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full border border-[#D6B59F]/20" />
        <div className="absolute -bottom-40 -left-20 w-96 h-96 rounded-full bg-[#B88978]/10 blur-3xl" />

        <div className="relative z-10 max-w-5xl px-5 mx-auto text-center">

          <div className="flex items-center justify-center gap-2 mb-5">
            <FaStar className="text-[#D6B59F] text-xs" />
            <span className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#D6B59F]">
              The Crystal Beauty Collection
            </span>
            <FaStar className="text-[#D6B59F] text-xs" />
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#F8F3EF] mb-5">
            Discover Your
            <span className="block italic text-[#D6B59F]">
              Beauty Essentials
            </span>
          </h1>

          <p className="max-w-xl mx-auto text-sm sm:text-base leading-7 text-[#E8DAD2]/75">
            Explore our carefully selected collection of beauty and skincare
            essentials, made to complement your everyday routine.
          </p>

          <div className="flex justify-center mt-7">
            <div className="w-16 h-[1px] bg-[#C6A58F]" />
          </div>

        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="max-w-[1400px] px-5 py-12 mx-auto sm:px-8 lg:px-12">

        {/* SECTION HEADING */}
        <div className="flex flex-col gap-6 mb-9 md:flex-row md:items-end md:justify-between">

          <div>
            <p className="mb-2 text-[10px] tracking-[0.25em] uppercase text-[#B88978]">
              Find your favourites
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl text-[#3D302C]">
              Our Collection
            </h2>

            <p className="mt-2 text-sm text-[#9A8176]">
              Discover something beautiful for yourself.
            </p>
          </div>

          {/* SEARCH BAR */}
          <div className="w-full md:max-w-md">

            <div className="relative">

              <FaMagnifyingGlass className="absolute left-5 top-1/2 -translate-y-1/2 text-[#B88978] text-sm" />

              <input
                type="text"
                placeholder="Search beauty products..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full py-4 pl-12 pr-12 text-sm text-[#3D302C] bg-white border border-[#E8DAD2] rounded-full shadow-sm outline-none placeholder:text-[#B7A49A] focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10 transition-all duration-300"
              />

              {query && (
                <button
                  onClick={clearSearch}
                  type="button"
                  aria-label="Clear search"
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-[#9A8176] hover:text-[#3D302C] transition"
                >
                  <FaXmark />
                </button>
              )}

            </div>

          </div>

        </div>

        {/* PRODUCT COUNT */}
        <div className="flex items-center justify-between pb-4 mb-7 border-b border-[#E8DAD2]">

          <p className="text-xs text-[#806B62]">
            {loadingStatus === "loaded" ? (
              <>
                Showing{" "}
                <span className="font-semibold text-[#3D302C]">
                  {products.length}
                </span>{" "}
                {products.length === 1 ? "product" : "products"}
                {query && (
                  <span> for "{query}"</span>
                )}
              </>
            ) : (
              "Discover our collection"
            )}
          </p>

          <span className="hidden sm:block text-[10px] tracking-[0.18em] uppercase text-[#B88978]">
            Beauty · Care · Confidence
          </span>

        </div>

        {/* LOADING STATE */}
        {loadingStatus === "loading" && (
          <div className="flex flex-col items-center justify-center py-24">

            <div className="relative w-12 h-12">
              <div className="absolute inset-0 border-[3px] border-[#E8DAD2] rounded-full" />
              <div className="absolute inset-0 border-[3px] border-[#B88978] border-t-transparent rounded-full animate-spin" />
            </div>

            <p className="mt-5 text-sm text-[#9A8176]">
              Discovering beautiful products...
            </p>

          </div>
        )}

        {/* PRODUCT GRID */}
        {loadingStatus === "loaded" && products.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:gap-8">

            {products.map((product) => (
              <Productcard
                key={product._id || product.productId}
                product={product}
              />
            ))}

          </div>
        )}

        {/* EMPTY STATE */}
        {loadingStatus === "loaded" && products.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">

            <div className="flex items-center justify-center w-20 h-20 mb-6 rounded-full bg-[#E8DAD2]/50">
              <FaMagnifyingGlass className="text-2xl text-[#B88978]" />
            </div>

            <h3 className="font-serif text-2xl text-[#3D302C] mb-3">
              No Products Found
            </h3>

            <p className="max-w-sm text-sm leading-7 text-[#9A8176]">
              We couldn't find any products matching your search.
              Try another name or explore our full collection.
            </p>

            {query && (
              <button
                onClick={clearSearch}
                className="mt-6 px-7 py-3 bg-[#3D302C] text-white rounded-full text-xs font-semibold tracking-wide hover:bg-[#5D4941] transition"
              >
                View All Products
              </button>
            )}

          </div>
        )}

        {/* ERROR STATE */}
        {loadingStatus === "error" && (
          <div className="flex flex-col items-center justify-center py-24 text-center">

            <h3 className="font-serif text-2xl text-[#3D302C] mb-3">
              Something Went Wrong
            </h3>

            <p className="text-sm text-[#9A8176] mb-6">
              We couldn't load the products. Please try again.
            </p>

            <button
              onClick={() => setQuery((current) => current)}
              className="px-7 py-3 bg-[#3D302C] text-white rounded-full text-xs font-semibold hover:bg-[#5D4941] transition"
            >
              Try Again
            </button>

          </div>
        )}

      </section>

    </div>
  );
}
