import { useNavigate, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaHouse,
  FaMagnifyingGlass,
  FaStar,
} from "react-icons/fa6";

export default function ProductNotFound() {
  const navigate = useNavigate();

  return (
    <div className="relative flex items-center justify-center min-h-screen px-5 py-16 overflow-hidden bg-[#F8F3EF]">

      {/* Decorative Background */}
      <div className="absolute top-[-100px] right-[-100px] w-80 h-80 rounded-full border border-[#D6B59F]/40" />
      <div className="absolute bottom-[-120px] left-[-100px] w-96 h-96 rounded-full bg-[#E8DAD2]/40 blur-3xl" />

      <div className="relative z-10 w-full max-w-2xl text-center">

        {/* Brand */}
        <Link to="/" className="inline-flex items-center gap-3 mb-12 group">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#3D302C] border border-[#C6A58F] group-hover:scale-105 transition">
            <span className="font-serif text-3xl text-[#D6B59F]">C</span>
          </div>

          <div className="text-left">
            <h3 className="font-serif text-xl tracking-[0.15em] text-[#3D302C]">
              CRYSTAL
            </h3>
            <p className="text-[9px] tracking-[0.3em] text-[#9A765F]">
              BEAUTY & CARE
            </p>
          </div>
        </Link>

        {/* 404 Illustration */}
        <div className="relative mb-7">

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-64 h-64 rounded-full border border-[#D6B59F]/40" />
          </div>

          <div className="relative flex items-center justify-center">
            <h1 className="font-serif text-[130px] sm:text-[180px] leading-none font-bold text-[#E8DAD2] select-none">
              404
            </h1>

            <div className="absolute flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#3D302C] border-4 border-[#F8F3EF] shadow-xl">
              <FaMagnifyingGlass className="text-3xl sm:text-4xl text-[#D6B59F]" />
            </div>
          </div>

          <FaStar className="absolute top-3 left-[20%] text-[#B88978] text-lg animate-pulse" />
          <FaStar className="absolute bottom-5 right-[20%] text-[#C6A58F] text-sm animate-pulse" />

        </div>

        {/* Message */}
        <p className="mb-4 text-[10px] tracking-[0.3em] uppercase text-[#B88978]">
          A little unexpected detour
        </p>

        <h2 className="font-serif text-3xl sm:text-4xl text-[#3D302C] mb-5">
          Oops! Product Not Found
        </h2>

        <p className="max-w-md mx-auto mb-9 text-sm sm:text-base leading-7 text-[#806B62]">
          The product you're looking for may have been removed,
          is temporarily unavailable, or the link might be incorrect.
          Let's help you find something beautiful instead.
        </p>

        {/* Buttons */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">

          <button
            onClick={() => navigate("/")}
            className="flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 rounded-full bg-[#3D302C] text-white text-xs font-semibold tracking-wide shadow-lg shadow-[#3D302C]/10 hover:bg-[#5D4941] hover:-translate-y-1 transition-all duration-300"
          >
            <FaHouse className="text-xs" />
            Back to Home
          </button>

          <button
            onClick={() => navigate("/products")}
            className="flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 rounded-full border border-[#C6A58F] text-[#5D4941] text-xs font-semibold tracking-wide hover:bg-[#E8DAD2]/50 hover:-translate-y-1 transition-all duration-300"
          >
            Explore Products
            <FaArrowLeft className="text-xs rotate-180" />
          </button>

        </div>

        {/* Footer */}
        <div className="mt-14 pt-7 border-t border-[#E8DAD2]">
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#B7A49A]">
            Crystal Beauty & Care · A little luxury, every day.
          </p>
        </div>

      </div>
    </div>
  );
}
