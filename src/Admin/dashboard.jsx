import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    loadOrders();
    loadProducts();
    loadUsers();
  }, []);

  const loadOrders = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      console.warn("Token not found, cannot load orders.");
      setOrders([]);
      return;
    }

    const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/orders`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setOrders(Array.isArray(response.data) ? response.data : []);
  } catch (err) {
    console.error("Error loading orders", err);
    setOrders([]);
  }
};


  const loadProducts = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/products`);
      const productList = response.data?.products;
      setProducts(Array.isArray(productList) ? productList : []);
    } catch (err) {
      console.error("Error loading products", err);
      setProducts([]);
    }
  };

  const loadUsers = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      console.warn("Token not found, cannot load users.");
      setUsers([]); // Corrected: was mistakenly setOrders
      return;
    }

    const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/users`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const userList = response.data?.users || response.data; // This handles both array and { users: [] } structure
    setUsers(Array.isArray(userList) ? userList : []);
  } catch (err) {
    console.error("Error loading users", err);
    setUsers([]);
  }
};


  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="mb-8 text-3xl font-bold text-center text-gray-800">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Orders Card */}
        <div className="p-6 bg-white shadow-lg rounded-2xl">
          <h2 className="mb-2 text-xl font-semibold text-gray-800">Orders</h2>
          <p className="text-gray-600">Total: {orders.length}</p>
          <button
            onClick={() => navigate("/admin/orders")}
            className="w-full py-2 mt-4 text-white transition bg-blue-600 rounded hover:bg-blue-700"
          >
            View Orders
          </button>
        </div>

        {/* Products Card */}
        <div className="p-6 bg-white shadow-lg rounded-2xl">
          <h2 className="mb-2 text-xl font-semibold text-gray-800">Products</h2>
          <p className="text-gray-600">Total: {products.length}</p>
          <button
            onClick={() => navigate("/admin/products")}
            className="w-full py-2 mt-4 text-white transition bg-green-600 rounded hover:bg-green-700"
          >
            Manage Products
          </button>
        </div>

        {/* Users Card */}
        <div className="p-6 bg-white shadow-lg rounded-2xl">
          <h2 className="mb-2 text-xl font-semibold text-gray-800">Users</h2>
          <p className="text-gray-600">Total: {users.length}</p>
          <button
            onClick={() => navigate("/admin/users")}
            className="w-full py-2 mt-4 text-white transition bg-purple-600 rounded hover:bg-purple-700"
          >
            Manage Users
          </button>
        </div>
      </div>
    </div>
  );
}
