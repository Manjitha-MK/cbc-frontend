import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaBars,
  FaXmark,
  FaUser,
  FaArrowRight,
} from "react-icons/fa6";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Service", path: "/service" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";

    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
    );
  };

  return (
    <>
      {/* ANNOUNCEMENT BAR */}
      <div className="relative z-[60] overflow-hidden bg-[#3D302C]">
        <div className="mx-auto flex min-h-[34px] max-w-[1440px] items-center justify-center px-4">
          <p className="text-center text-[9px] font-medium tracking-[0.2em] text-[#F8F3EF] sm:text-[10px] sm:tracking-[0.28em]">
            YOUR BEAUTY, YOUR MOMENT
            <span className="mx-3 text-[#D6B59F]">✦</span>
            DISCOVER THE CRYSTAL EXPERIENCE
          </p>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <header className="sticky top-0 z-50 w-full border-b border-[#E8DAD2] bg-[#F8F3EF]/95 shadow-[0_4px_20px_rgba(61,48,44,0.035)] backdrop-blur-xl">

        <nav className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

          <div className="grid h-[78px] grid-cols-2 items-center lg:grid-cols-[1fr_auto_1fr]">

            {/* BRAND */}
            <Link
              to="/"
              onClick={closeMenu}
              className="flex items-center gap-3 group w-fit"
            >
              <div className="relative flex h-[47px] w-[47px] shrink-0 items-center justify-center rounded-full border border-[#C6A58F] transition-all duration-500 group-hover:rotate-12 group-hover:border-[#9A765F]">
                <div className="absolute inset-[4px] rounded-full border border-[#E8DAD2]" />
                <span className="relative font-serif text-[23px] font-medium text-[#9A765F]">
                  C
                </span>
              </div>

              <div className="leading-none">
                <h1 className="font-serif text-[20px] font-semibold tracking-[0.17em] text-[#3D302C] sm:text-[22px]">
                  CRYSTAL
                </h1>
                <p className="mt-[7px] text-[8px] font-medium tracking-[0.38em] text-[#9A765F] sm:text-[9px]">
                  BEAUTY & CARE
                </p>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div className="items-center hidden h-full gap-7 lg:flex xl:gap-9">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`group relative flex h-full items-center text-[11px] font-semibold tracking-[0.12em] transition-colors duration-300 xl:text-[12px] ${
                    isActive(item.path)
                      ? "text-[#B88978]"
                      : "text-[#5F4B43] hover:text-[#B88978]"
                  }`}
                >
                  {item.name.toUpperCase()}

                  <span
                    className={`absolute bottom-[19px] left-0 h-[2px] rounded-full bg-[#B88978] transition-all duration-300 ${
                      isActive(item.path)
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              ))}
            </div>

            {/* DESKTOP ACCOUNT ACTIONS */}
            <div className="items-center justify-end hidden gap-7 lg:flex">

              <Link
                to="/login"
                className="group flex items-center gap-2 text-[11px] font-semibold tracking-[0.13em] text-[#5F4B43] transition-colors hover:text-[#B88978]"
              >
                <FaUser className="text-[11px] text-[#9A765F]" />
                LOGIN
              </Link>

              <Link
                to="/register"
                className="group flex items-center gap-3 rounded-full bg-[#B88978] px-6 py-[13px] text-[10px] font-semibold tracking-[0.15em] text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9A765F] hover:shadow-lg hover:shadow-[#B88978]/20"
              >
                JOIN US
                <FaArrowRight className="text-[10px] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* MOBILE ACTIONS */}
            <div className="flex items-center justify-end gap-3 lg:hidden">

              <Link
                to="/login"
                onClick={closeMenu}
                aria-label="Login"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8DAD2] text-[#9A765F] transition-all duration-300 hover:border-[#B88978] hover:bg-[#E8DAD2]/50"
              >
                <FaUser className="text-sm" />
              </Link>

              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3D302C] text-[#F8F3EF] transition-all duration-300 hover:bg-[#9A765F]"
              >
                {isMenuOpen ? (
                  <FaXmark className="text-lg" />
                ) : (
                  <FaBars className="text-base" />
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* MOBILE MENU */}
        <div
          className={`absolute left-0 top-full w-full overflow-hidden border-b border-[#E8DAD2] bg-[#F8F3EF] shadow-[0_20px_35px_rgba(61,48,44,0.10)] transition-all duration-300 lg:hidden ${
            isMenuOpen
              ? "visible max-h-[620px] opacity-100"
              : "invisible max-h-0 opacity-0"
          }`}
        >
          <div className="mx-auto max-w-[1440px] px-6 pb-8 pt-7 sm:px-10">

            <div className="flex items-center justify-between mb-5">
              <p className="text-[10px] font-semibold tracking-[0.25em] text-[#B88978]">
                EXPLORE OUR WORLD
              </p>

              <span className="font-serif text-xs italic text-[#9A765F]">
                Crystal Beauty
              </span>
            </div>

            {/* MOBILE LINKS */}
            <div>
              {navItems.map((item, index) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className={`group flex items-center justify-between border-b border-[#E8DAD2] py-[15px] transition-all duration-300 ${
                    isActive(item.path)
                      ? "text-[#B88978]"
                      : "text-[#3D302C] hover:pl-2 hover:text-[#B88978]"
                  }`}
                >
                  <div className="flex items-center gap-5">
                    <span className="text-[10px] tracking-wider text-[#B88978]/70">
                      0{index + 1}
                    </span>

                    <span className="font-serif text-[19px] tracking-wide">
                      {item.name}
                    </span>
                  </div>

                  <FaArrowRight className="text-[11px] text-[#B88978] transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              ))}
            </div>

            {/* MOBILE SIGN UP */}
            <Link
              to="/register"
              onClick={closeMenu}
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-[#B88978] py-[15px] text-[10px] font-semibold tracking-[0.2em] text-white transition-all duration-300 hover:bg-[#9A765F]"
            >
              CREATE YOUR ACCOUNT
              <FaArrowRight className="text-[10px]" />
            </Link>

            <p className="mt-6 text-center font-serif text-sm italic text-[#9A765F]">
              A little luxury, every day.
            </p>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
