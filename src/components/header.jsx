import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { RxHamburgerMenu } from "react-icons/rx";
import {
  FaUser,
  FaArrowRight,
  FaCartShopping,
  FaArrowRightFromBracket,
} from "react-icons/fa6";
import NavSlider from "./navslider";
import toast from "react-hot-toast";

export default function Header() {
  const [isSliderOpen, setIsSliderOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    toast.success("Logged out successfully!");
    navigate("/");
  };

  const handleCart = () => {
    if (!token) {
      toast.error("Please login to access your cart.");
      navigate("/login");
      return;
    }

    navigate("/cart");
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {isSliderOpen && (
        <NavSlider closeSlider={() => setIsSliderOpen(false)} />
      )}

      {/* Announcement Bar */}
      <div className="hidden sm:flex items-center justify-center bg-[#3D302C] text-[#F8F3EF] py-2 px-4">
        <p className="text-[10px] sm:text-xs tracking-[0.18em] uppercase text-center">
          Discover your beauty · Celebrate your confidence
          <span className="mx-2 text-[#D6B59F]">✦</span>
          Crystal Beauty & Care
        </p>
      </div>

      <header className="sticky top-0 z-50 w-full bg-[#F8F3EF]/95 backdrop-blur-xl border-b border-[#E8DAD2] shadow-[0_4px_20px_rgba(61,48,44,0.04)]">

        <div className="max-w-[1500px] mx-auto h-[76px] px-5 sm:px-8 lg:px-12 flex items-center justify-between">

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">

            <div className="relative w-12 h-12 rounded-full bg-[#3D302C] flex items-center justify-center border border-[#C6A58F] group-hover:scale-105 transition-transform duration-300">
              <span className="font-serif text-xl text-[#D6B59F]">
                MK
              </span>
            </div>

            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl tracking-[0.12em] text-[#3D302C] leading-none">
                CRYSTAL
              </span>
              <span className="text-[8px] sm:text-[9px] tracking-[0.32em] text-[#9A765F] mt-1.5">
                BEAUTY & CARE
              </span>
            </div>

          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="items-center hidden lg:flex gap-9 xl:gap-12">

            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 group ${
                  isActive(item.path)
                    ? "text-[#9A765F]"
                    : "text-[#5D4941] hover:text-[#9A765F]"
                }`}
              >
                {item.name}

                <span
                  className={`absolute left-0 -bottom-1 h-[2px] bg-[#B88978] transition-all duration-300 ${
                    isActive(item.path)
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}

            <button
              onClick={handleCart}
              className={`relative py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 group ${
                isActive("/cart")
                  ? "text-[#9A765F]"
                  : "text-[#5D4941] hover:text-[#9A765F]"
              }`}
            >
              Cart

              <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-[#B88978] transition-all duration-300 ${
                  isActive("/cart")
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              />
            </button>

          </nav>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-3 sm:gap-5">

            {/* Desktop Cart Icon */}
            <button
              onClick={handleCart}
              aria-label="Shopping cart"
              className="hidden md:flex items-center justify-center w-10 h-10 rounded-full border border-[#E8DAD2] text-[#5D4941] hover:bg-[#E8DAD2] hover:text-[#3D302C] transition-all duration-300"
            >
              <FaCartShopping className="text-sm" />
            </button>

            {/* Authentication */}
            {token ? (
              <button
                onClick={handleLogout}
                className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-[#3D302C] text-white rounded-full text-xs font-semibold tracking-wide hover:bg-[#5D4941] transition-all duration-300 shadow-md shadow-[#3D302C]/10"
              >
                <FaArrowRightFromBracket className="text-xs" />
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="hidden md:flex items-center gap-2 px-6 py-2.5 bg-[#3D302C] text-white rounded-full text-xs font-semibold tracking-wide hover:bg-[#5D4941] transition-all duration-300 shadow-md shadow-[#3D302C]/10"
              >
                <FaUser className="text-xs" />
                Login
                <FaArrowRight className="text-[10px]" />
              </Link>
            )}

            {/* Mobile / Tablet Hamburger */}
            <button
              onClick={() => setIsSliderOpen(true)}
              className="lg:hidden flex items-center justify-center w-11 h-11 rounded-full border border-[#E8DAD2] text-[#3D302C] hover:bg-[#E8DAD2] transition-all duration-300"
              aria-label="Open navigation menu"
            >
              <RxHamburgerMenu className="text-2xl" />
            </button>

          </div>

        </div>
      </header>
    </>
  );
}
