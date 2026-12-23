/* eslint-disable react/prop-types */
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import {
  FaXmark,
  FaHouse,
  FaBagShopping,
  FaCircleInfo,
  FaEnvelope,
  FaCartShopping,
  FaArrowRight,
  FaStar,
} from "react-icons/fa6";

export default function NavSlider({ closeSlider }) {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/", icon: FaHouse },
    { name: "Products", path: "/products", icon: FaBagShopping },
    { name: "About Us", path: "/about", icon: FaCircleInfo },
    { name: "Contact Us", path: "/contact", icon: FaEnvelope },
    { name: "My Cart", path: "/cart", icon: FaCartShopping },
  ];

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") closeSlider();
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [closeSlider]);

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
    );
  };

  return (
    <>
      {/* BACKDROP */}
      <div
        onClick={closeSlider}
        className="fixed inset-0 z-[100] bg-[#241A17]/60 backdrop-blur-[3px] transition-opacity duration-300 lg:hidden"
      />

      {/* NAVIGATION DRAWER */}
      <aside className="fixed left-0 top-0 z-[101] flex h-full w-[310px] max-w-[88vw] flex-col overflow-y-auto border-r border-[#E8DAD2] bg-[#F8F3EF] shadow-[15px_0_50px_rgba(61,48,44,0.15)] sm:w-[350px] lg:hidden">

        {/* BRAND HEADER */}
        <div className="relative border-b border-[#E8DAD2] px-6 pb-7 pt-8">

          <button
            onClick={closeSlider}
            aria-label="Close navigation"
            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#E8DAD2] text-[#806B62] transition-all duration-300 hover:border-[#B88978] hover:bg-[#E8DAD2] hover:text-[#3D302C]"
          >
            <FaXmark className="text-sm" />
          </button>

          {/* BRAND */}
          <Link
            to="/"
            onClick={closeSlider}
            className="flex items-center gap-3 w-fit"
          >
            <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#C6A58F]">
              <div className="absolute inset-[4px] rounded-full border border-[#E8DAD2]" />
              <span className="relative font-serif text-2xl text-[#9A765F]">
                C
              </span>
            </div>

            <div>
              <h2 className="font-serif text-[21px] font-semibold tracking-[0.16em] text-[#3D302C]">
                CRYSTAL
              </h2>
              <p className="mt-1.5 text-[9px] tracking-[0.35em] text-[#9A765F]">
                BEAUTY & CARE
              </p>
            </div>
          </Link>

          <div className="mt-7">
            <div className="flex items-center gap-2">
              <FaStar className="text-[9px] text-[#B88978]" />
              <p className="text-[9px] font-semibold tracking-[0.25em] text-[#B88978]">
                DISCOVER YOUR BEAUTY
              </p>
            </div>

            <p className="mt-2 font-serif text-lg italic text-[#5F4B43]">
              A little luxury, every day.
            </p>
          </div>
        </div>

        {/* NAVIGATION LINKS */}
        <div className="flex-1 px-6 py-8">

          <p className="mb-5 text-[10px] font-semibold tracking-[0.25em] text-[#A38B80]">
            MENU
          </p>

          <nav className="flex flex-col">
            {navItems.map((item, index) => {
              const Icon = item.icon;
              const active = isActive(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeSlider}
                  className={`group flex items-center justify-between border-b border-[#E8DAD2] py-[18px] transition-all duration-300 ${
                    active
                      ? "text-[#B88978]"
                      : "text-[#5F4B43] hover:pl-2 hover:text-[#B88978]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-300 ${
                      active
                        ? "bg-[#E8DAD2] text-[#9A765F]"
                        : "bg-white text-[#9A765F] group-hover:bg-[#E8DAD2]"
                    }`}>
                      <Icon className="text-sm" />
                    </span>

                    <div>
                      <span className="block font-serif text-[17px]">
                        {item.name}
                      </span>
                      <span className="mt-1 block text-[9px] tracking-[0.15em] text-[#A38B80]">
                        0{index + 1}
                      </span>
                    </div>
                  </div>

                  <FaArrowRight className={`text-[11px] transition-transform duration-300 ${
                    active
                      ? "translate-x-0 text-[#B88978]"
                      : "text-[#C6A58F] group-hover:translate-x-1"
                  }`} />
                </Link>
              );
            })}
          </nav>

          {/* ACCOUNT LINKS */}
          <div className="mt-8">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.25em] text-[#A38B80]">
              YOUR ACCOUNT
            </p>

            <Link
              to="/login"
              onClick={closeSlider}
              className="flex items-center justify-center gap-3 rounded-full border border-[#B88978] py-3.5 text-[10px] font-semibold tracking-[0.16em] text-[#9A765F] transition-all duration-300 hover:bg-[#E8DAD2]"
            >
              LOGIN TO YOUR ACCOUNT
              <FaArrowRight className="text-[10px]" />
            </Link>

            <Link
              to="/register"
              onClick={closeSlider}
              className="mt-3 flex items-center justify-center gap-3 rounded-full bg-[#B88978] py-3.5 text-[10px] font-semibold tracking-[0.16em] text-white transition-all duration-300 hover:bg-[#9A765F]"
            >
              CREATE AN ACCOUNT
              <FaArrowRight className="text-[10px]" />
            </Link>
          </div>
        </div>

        {/* FOOTER */}
        <div className="border-t border-[#E8DAD2] bg-[#3D302C] px-6 py-6">
          <p className="text-center font-serif text-base italic text-[#D6B59F]">
            Celebrate your natural beauty.
          </p>

          <p className="mt-3 text-center text-[9px] tracking-[0.2em] text-[#F8F3EF]/60">
            © {new Date().getFullYear()} CRYSTAL BEAUTY
          </p>
        </div>
      </aside>
    </>
  );
}
