import {
  Link,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useState } from "react";

import {
  Menu,
  X,
  LayoutDashboard,
  ShoppingBag,
  Package,
  Users,
  LogOut,
  Sparkles,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

import Dashboard from "../Admin/dashboard";
import Products from "../Admin/products";
import AddProductForm from "../Admin/adminProductForm";
import EditProductForm from "../Admin/EditFormPage";
import AdminOrderPage from "../Admin/adminOrderPage";
import AdminUserPage from "../Admin/adminUserPage";
import Home from "./home";


const navItems = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Orders",
    path: "/admin/orders",
    icon: ShoppingBag,
  },
  {
    name: "Products",
    path: "/admin/products",
    icon: Package,
  },
  {
    name: "Users",
    path: "/admin/users",
    icon: Users,
  },
];


export default function AdminHomePage() {

  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogout, setShowLogout] = useState(false);


  function handleLogout() {
    localStorage.removeItem("token");

    setShowLogout(false);

    navigate("/", {
      replace: true,
    });
  }


  const currentPage =
    navItems.find(
      (item) => location.pathname === item.path
    )?.name || "Admin Panel";


  return (

    <div className="flex h-screen overflow-hidden bg-[#F8F3EF] text-[#3D302C]">


      {/* =====================================================
          MOBILE OVERLAY
      ====================================================== */}

      {sidebarOpen && (

        <div
          className="fixed inset-0 z-40 bg-[#3D302C]/30 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
        />

      )}


      {/* =====================================================
          SIDEBAR
      ====================================================== */}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex w-[270px] flex-col
          border-r border-[#9A765F]/15
          bg-[#E8DAD2]

          transition-transform duration-300

          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }

          md:static
          md:translate-x-0
        `}
      >


        {/* =================================================
            BRAND
        ================================================= */}

        <div className="border-b border-[#9A765F]/15 px-6 py-7">

          <div className="flex items-center gap-3">

            <div
              className="
                flex h-11 w-11
                items-center justify-center
                rounded-full
                bg-[#F8F3EF]
                text-[#9A765F]
                shadow-sm
              "
            >
              <Sparkles size={21} />
            </div>


            <div>

              <h1
                className="
                  text-lg
                  font-semibold
                  tracking-[3px]
                  text-[#3D302C]
                "
              >
                CRYSTAL
              </h1>

              <p
                className="
                  mt-0.5
                  text-[9px]
                  tracking-[4px]
                  text-[#9A765F]
                "
              >
                BEAUTY
              </p>

            </div>


            {/* Mobile close */}

            <button
              onClick={() => setSidebarOpen(false)}
              className="
                ml-auto
                text-[#9A765F]
                hover:text-[#3D302C]
                md:hidden
              "
            >
              <X size={21} />
            </button>

          </div>

        </div>



        {/* =================================================
            ADMIN PROFILE
        ================================================= */}

        <div className="px-5 pt-7">

          <div
            className="
              rounded-2xl
              border
              border-[#9A765F]/15
              bg-[#F8F3EF]/70
              p-4
            "
          >

            <div className="flex items-center gap-3">

              <div
                className="
                  flex h-10 w-10
                  items-center justify-center
                  rounded-full
                  bg-[#B88978]
                  text-white
                "
              >
                <ShieldCheck size={19} />
              </div>


              <div>

                <p className="text-sm font-semibold text-[#3D302C]">
                  Administrator
                </p>

                <p className="mt-0.5 text-xs text-[#9A765F]">
                  Crystal Beauty
                </p>

              </div>

            </div>

          </div>

        </div>



        {/* =================================================
            NAVIGATION
        ================================================= */}

        <div className="flex-1 px-5 py-8">

          <p
            className="
              mb-4
              px-3
              text-[10px]
              font-semibold
              tracking-[2px]
              text-[#9A765F]
            "
          >
            MANAGEMENT
          </p>


          <nav className="flex flex-col gap-2">

            {navItems.map((item) => {

              const Icon = item.icon;

              const active =
                location.pathname === item.path;


              return (

                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}

                  className={`
                    group
                    flex
                    items-center
                    justify-between
                    rounded-xl
                    px-4
                    py-3.5
                    text-sm
                    font-medium

                    transition-all
                    duration-200

                    ${
                      active
                        ? `
                          bg-[#B88978]
                          text-white
                          shadow-md
                          shadow-[#B88978]/20
                        `
                        : `
                          text-[#6F5B53]
                          hover:bg-[#F8F3EF]/70
                          hover:text-[#3D302C]
                        `
                    }
                  `}
                >

                  <div className="flex items-center gap-3">

                    <Icon
                      size={19}
                      className={`
                        ${
                          active
                            ? "text-white"
                            : "text-[#9A765F] group-hover:text-[#B88978]"
                        }
                      `}
                    />

                    {item.name}

                  </div>


                  {active && (

                    <ChevronRight
                      size={16}
                      className="text-white/80"
                    />

                  )}

                </Link>

              );

            })}

          </nav>

        </div>



        {/* =================================================
            LOGOUT
        ================================================= */}

        <div className="border-t border-[#9A765F]/15 p-5">

          <button
            onClick={() => setShowLogout(true)}

            className="
              flex
              w-full
              items-center
              gap-3
              rounded-xl
              border
              border-[#B88978]/20
              bg-[#F8F3EF]/50
              px-4
              py-3.5
              text-sm
              font-medium
              text-[#8D5E58]

              transition-all

              hover:bg-[#B88978]
              hover:text-white
              hover:border-[#B88978]
            "
          >

            <LogOut size={18} />

            Logout

          </button>


          <p
            className="
              mt-5
              text-center
              text-[9px]
              tracking-[2px]
              text-[#9A765F]/70
            "
          >
            CRYSTAL BEAUTY
          </p>

        </div>

      </aside>



      {/* =====================================================
          MAIN AREA
      ====================================================== */}

      <main className="flex flex-col flex-1 min-w-0 overflow-hidden">


        {/* =================================================
            TOP HEADER
        ================================================= */}

        <header
          className="
            flex
            h-[76px]
            shrink-0
            items-center
            justify-between

            border-b
            border-[#9A765F]/15

            bg-white/70

            px-5
            backdrop-blur-md

            md:px-9
          "
        >

          <div className="flex items-center gap-4">


            {/* Mobile menu */}

            <button
              onClick={() => setSidebarOpen(true)}

              className="
                rounded-xl
                border
                border-[#9A765F]/20
                bg-[#F8F3EF]
                p-2.5
                text-[#9A765F]

                hover:bg-[#E8DAD2]

                md:hidden
              "
            >
              <Menu size={21} />
            </button>


            <div>

              <p
                className="
                  hidden
                  text-[10px]
                  tracking-[2px]
                  text-[#9A765F]
                  sm:block
                "
              >
                CRYSTAL BEAUTY
              </p>

              <h2
                className="
                  mt-0.5
                  text-lg
                  font-semibold
                  text-[#3D302C]
                "
              >
                {currentPage}
              </h2>

            </div>

          </div>



          {/* Status */}

          <div
            className="
              hidden
              items-center
              gap-2
              rounded-full
              border
              border-[#9A765F]/15
              bg-[#F8F3EF]
              px-4
              py-2

              sm:flex
            "
          >

            <span
              className="
                h-2
                w-2
                rounded-full
                bg-[#B88978]
              "
            />

            <span
              className="
                text-xs
                text-[#806B62]
              "
            >
              Admin account
            </span>

          </div>

        </header>



        {/* =================================================
            PAGE CONTENT
        ================================================= */}

        <div
          className="flex-1 p-4 overflow-y-auto  md:p-8"
        >

          <Routes>

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/orders"
              element={<AdminOrderPage />}
            />

            <Route
              path="/products"
              element={<Products />}
            />

            <Route
              path="/users"
              element={<AdminUserPage />}
            />

            <Route
              path="/products/addProducts"
              element={<AddProductForm />}
            />

            <Route
              path="/products/editProducts"
              element={<EditProductForm />}
            />

            <Route
              path="/"
              element={<Home />}
            />

          </Routes>

        </div>

      </main>



      {/* =====================================================
          LOGOUT MODAL
      ====================================================== */}

      {showLogout && (

        <div
          className="
            fixed
            inset-0
            z-[100]

            flex
            items-center
            justify-center

            bg-[#3D302C]/30
            p-4

            backdrop-blur-sm
          "
        >

          <div
            className="
              w-full
              max-w-sm

              rounded-3xl

              border
              border-[#9A765F]/15

              bg-[#F8F3EF]

              p-7

              shadow-2xl
            "
          >


            {/* Icon */}

            <div
              className="
                mx-auto
                mb-5

                flex
                h-14
                w-14
                items-center
                justify-center

                rounded-full

                bg-[#E8DAD2]

                text-[#B88978]
              "
            >

              <LogOut size={23} />

            </div>



            <h3
              className="
                text-center
                text-xl
                font-semibold
                text-[#3D302C]
              "
            >
              Leave Admin Panel?
            </h3>


            <p
              className="
                mt-3
                text-center
                text-sm
                leading-6
                text-[#806B62]
              "
            >
              Are you sure you want to logout from
              your Crystal Beauty admin account?
            </p>



            {/* Buttons */}

            <div className="flex gap-3 mt-7">

              <button
                onClick={() => setShowLogout(false)}

                className="
                  flex-1
                  rounded-xl

                  border
                  border-[#9A765F]/20

                  bg-white

                  px-4
                  py-3

                  text-sm
                  font-medium
                  text-[#6F5B53]

                  transition

                  hover:bg-[#E8DAD2]
                "
              >
                Cancel
              </button>


              <button
                onClick={handleLogout}

                className="
                  flex-1
                  rounded-xl

                  bg-[#B88978]

                  px-4
                  py-3

                  text-sm
                  font-semibold
                  text-white

                  shadow-md
                  shadow-[#B88978]/20

                  transition

                  hover:bg-[#9F7163]
                "
              >
                Logout
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}
