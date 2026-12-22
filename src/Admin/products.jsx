import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [productsLoaded, setproductsLoaded] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!productsLoaded) {
      setLoading(true);
      axios
        .get("http://localhost:5000/api/products")
        .then((res) => {
          setProducts(res.data.products);
          setproductsLoaded(true);
        })
        .catch((err) => {
          console.error("Error fetching products:", err);
          setError("Failed to load products.");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [productsLoaded]);

  const handleDelete = (productId) => {
    const confirmDelete = confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return;

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Unauthorized. Please login.");
      return;
    }

    axios
      .delete(`http://localhost:5000/api/products/${productId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        toast.success("Product deleted successfully");
        setproductsLoaded(false); // re-fetch the product list
      })
      .catch((err) => {
        toast.error("Failed to delete product");
        console.error(err);
      });
  };

  return (
    <div className="relative min-h-screen p-6 mx-auto">
      <Link
        to="/admin/products/addProducts"
        className="absolute text-xl text-blue-500 border border-blue-400 rounded-xl p-3 bottom-[35px] right-[60px] hover:bg-blue-50 transition"
      >
        <FaPlus />
      </Link>
      <h1 className="mb-8 text-4xl font-bold text-center text-blue-700">
        Admin Products Page
      </h1>

      {loading ? (
        <div className="flex justify-center w-full h-full">
          <div className="w-10 h-10 border-[4px] border-gray-400 border-b-blue-500 rounded-full animate-spin"></div>
        </div>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-collapse border-gray-300 rounded-lg shadow-lg">
            <thead className="text-white bg-gradient-to-r from-blue-600 to-blue-800">
              <tr>
                <th className="px-6 py-3 text-sm font-bold text-left uppercase border">Product ID</th>
                <th className="px-6 py-3 text-sm font-bold text-left uppercase border">Product Name</th>
                <th className="px-6 py-3 text-sm font-bold text-left uppercase border">Price</th>
                <th className="px-6 py-3 text-sm font-bold text-left uppercase border">Last Price</th>
                <th className="px-6 py-3 text-sm font-bold text-left uppercase border">Stock</th>
                <th className="px-6 py-3 text-sm font-bold text-left uppercase border">Description</th>
                <th className="px-6 py-3 text-sm font-bold text-center uppercase border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product, index) => (
                <tr
                  key={product._id}
                  className={
                    index % 2 === 0
                      ? "bg-gray-50"
                      : "bg-white hover:bg-gray-100"
                  }
                >
                  <td className="px-6 py-4 text-sm border">{product.productId}</td>
                  <td className="px-6 py-4 text-sm font-medium border">{product.productName}</td>
                  <td className="px-6 py-4 text-sm font-bold text-green-600 border">${product.price}</td>
                  <td className="px-6 py-4 text-sm text-gray-500 line-through border">${product.lastPrice}</td>
                  <td className="px-6 py-4 text-sm border">{product.stock}</td>
                  <td className="px-6 py-4 text-sm border">{product.description}</td>
                  <td className="px-6 py-4 text-center border">
                    <button
                      className="px-2 py-1 mr-2 text-blue-500 rounded-lg hover:text-blue-700"
                      onClick={() => {
                        navigate("/admin/products/editProducts", {
                          state: { product: product },
                        });
                      }}
                    >
                      <FaEdit className="inline-block w-4 h-4 mr-1" />
                    </button>
                    <button
                      className="px-2 py-1 text-red-600 rounded-lg hover:text-red-800"
                      onClick={() => handleDelete(product.productId)}
                    >
                      <FaTrash className="inline-block w-4 h-4 mr-1" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
