import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaPlus, FaTrash, FaSearch, FaBoxOpen } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [productsLoaded, setProductsLoaded] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  useEffect(() => {
    if (!productsLoaded) {
      setLoading(true);
      setError(null);

      axios
        .get(`${API_URL}/api/products`)
        .then((res) => {
          setProducts(res.data.products || []);
          setProductsLoaded(true);
        })
        .catch((err) => {
          console.error("Error fetching products:", err);
          setError("Unable to load products. Please try again.");
        })
        .finally(() => setLoading(false));
    }
  }, [productsLoaded, API_URL]);

  const handleDelete = async (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login to continue.");
      return;
    }

    try {
      await axios.delete(`${API_URL}/api/products/${productId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Product deleted successfully");
      setProductsLoaded(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete product");
    }
  };

  // Important: This function only navigates.
  // It does not open an image/file picker.
  const handleEdit = (product) => {
    navigate("/admin/products/editProducts", {
      state: { product },
    });
  };

  const filteredProducts = products.filter((product) => {
    const query = search.toLowerCase();

    return (
      product.productName?.toLowerCase().includes(query) ||
      product.productId?.toLowerCase().includes(query)
    );
  });

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock || 0),
    0
  );

  const lowStock = products.filter(
    (product) => Number(product.stock) <= 10
  ).length;

  return (
    <div className="min-h-screen bg-[#F8F3EF] px-4 py-6 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="flex flex-col justify-between gap-5 mb-8 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#B88978]">
            Crystal Beauty / Management
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-[#3D302C] sm:text-4xl">
            Products
          </h1>

          <p className="mt-2 text-sm text-[#806B62]">
            Manage your beauty collection and product inventory.
          </p>
        </div>

        <Link
          to="/admin/products/addProducts"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B88978] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#B88978]/20 transition hover:bg-[#9A765F] hover:shadow-lg"
        >
          <FaPlus />
          Add New Product
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 mb-8 sm:grid-cols-3">

        <div className="rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#806B62]">Total Products</p>
              <h2 className="mt-2 text-3xl font-bold text-[#3D302C]">
                {products.length}
              </h2>
            </div>

            <div className="rounded-xl bg-[#F8F3EF] p-4 text-[#B88978]">
              <FaBoxOpen size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#806B62]">Available Stock</p>
              <h2 className="mt-2 text-3xl font-bold text-[#3D302C]">
                {totalStock}
              </h2>
            </div>

            <div className="rounded-xl bg-[#F8F3EF] p-4 text-[#9A765F]">
              <FaBoxOpen size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E8DAD2] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#806B62]">Low Stock Items</p>
              <h2 className="mt-2 text-3xl font-bold text-[#B88978]">
                {lowStock}
              </h2>
            </div>

            <div className="rounded-xl bg-[#F8F3EF] p-4 text-[#B88978]">
              <FaBoxOpen size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Product Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E8DAD2] bg-white shadow-sm">

        {/* Table Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E8DAD2] p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#3D302C]">
              Product Inventory
            </h2>
            <p className="mt-1 text-xs text-[#9A8176]">
              {filteredProducts.length} products displayed
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B88978]" />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-[#E8DAD2] bg-[#F8F3EF] py-3 pl-11 pr-4 text-sm text-[#3D302C] outline-none transition placeholder:text-[#A38B80] focus:border-[#B88978] focus:ring-2 focus:ring-[#B88978]/10"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex min-h-[300px] items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#E8DAD2] border-t-[#B88978]" />
          </div>
        ) : error ? (
          <div className="flex min-h-[250px] flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="text-sm text-red-500">{error}</p>

            <button
              onClick={() => setProductsLoaded(false)}
              className="rounded-lg bg-[#B88978] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#9A765F]"
            >
              Try Again
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex min-h-[250px] flex-col items-center justify-center p-6 text-center">
            <FaBoxOpen size={38} className="mb-4 text-[#D7BEB2]" />

            <h3 className="font-semibold text-[#3D302C]">
              No products found
            </h3>

            <p className="mt-2 text-sm text-[#9A8176]">
              Try another search or add a new product.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">

              <thead className="bg-[#F8F3EF]">
                <tr className="text-xs uppercase tracking-wider text-[#806B62]">
                  <th className="px-6 py-4 font-semibold">Product</th>
                  <th className="px-6 py-4 font-semibold">Product ID</th>
                  <th className="px-6 py-4 font-semibold">Price</th>
                  <th className="px-6 py-4 font-semibold">Last Price</th>
                  <th className="px-6 py-4 font-semibold">Stock</th>
                  <th className="px-6 py-4 font-semibold">Description</th>
                  <th className="px-6 py-4 font-semibold text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F0E7E2]">
                {filteredProducts.map((product) => (
                  <tr
                    key={product._id}
                    className="transition hover:bg-[#FCF9F7]"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {product.images?.[0] ? (
                          <img
                            src={product.images[0]}
                            alt={product.productName}
                            className="h-12 w-12 rounded-xl border border-[#E8DAD2] object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8F3EF] text-[#B88978]">
                            <FaBoxOpen />
                          </div>
                        )}

                        <span className="font-semibold text-[#3D302C]">
                          {product.productName}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-[#806B62]">
                      {product.productId}
                    </td>

                    <td className="px-6 py-4 text-sm font-bold text-[#9A765F]">
                      RS{Number(product.price).toFixed(2)}
                    </td>

                    <td className="px-6 py-4 text-sm text-[#A38B80] line-through">
                      RS{Number(product.lastPrice).toFixed(2)}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          Number(product.stock) <= 10
                            ? "bg-[#F9E8E3] text-[#B66C59]"
                            : "bg-[#EDF3EA] text-[#718765]"
                        }`}
                      >
                        {product.stock} units
                      </span>
                    </td>

                    <td className="max-w-[200px] px-6 py-4">
                      <p className="truncate text-sm text-[#806B62]">
                        {product.description}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">

                        {/* Edit navigates to the edit page only */}
                        <button
                          type="button"
                          title="Edit product"
                          onClick={() => handleEdit(product)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F8F3EF] text-[#9A765F] transition hover:bg-[#E8DAD2] hover:text-[#3D302C]"
                        >
                          <FaEdit />
                        </button>

                        <button
                          type="button"
                          title="Delete product"
                          onClick={() => handleDelete(product.productId)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F9EEEA] text-[#B66C59] transition hover:bg-[#F1DCD4]"
                        >
                          <FaTrash />
                        </button>

                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="mt-6 text-center text-xs text-[#A38B80]">
        Crystal Beauty Admin Panel · Product Management
      </p>
    </div>
  );
}
