import { Link, Routes, Route, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // Optional: install `lucide-react`
import Dashboard from "../Admin/dashboard";
import Products from "../Admin/products";
import AddProductForm from "../Admin/adminProductForm";
import EditProductForm from "../Admin/EditFormPage";
import AdminOrderPage from "../Admin/adminOrderPage";
import AdminUserPage from "../Admin/adminUserPage";

const navItems = [
  { name: "Dashboard", path: "/admin/dashboard" },
  { name: "Orders", path: "/admin/orders" },
  { name: "Products", path: "/admin/products" },
  { name: "Users", path: "/admin/users" },
];

export default function AdminHomePage() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      {/* Mobile Sidebar Toggle */}
      <div className="fixed z-50 md:hidden top-4 left-4">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 text-white bg-blue-800 rounded-md focus:outline-none"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed md:static z-40 h-full w-64 bg-blue-800 text-white transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <div className="p-6">
          <h2 className="mb-8 text-2xl font-bold text-center">Admin Panel</h2>
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)} // Close on mobile
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? "bg-blue-600 shadow"
                    : "hover:bg-blue-700"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 ml-0 overflow-y-auto md:ml-2 md:p-8">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/orders" element={<AdminOrderPage />} />
          <Route path="/products" element={<Products />} />
          <Route path="/users" element={<AdminUserPage />} />
          <Route path="/products/addProducts" element={<AddProductForm />} />
          <Route path="/products/editProducts" element={<EditProductForm />} />
        </Routes>
      </main>
    </div>
  );
}
