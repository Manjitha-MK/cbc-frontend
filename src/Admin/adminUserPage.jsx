import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminUserPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const response = await axios.get("http://localhost:5000/api/users", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUsers(response.data.users || []);
      } catch (error) {
        console.error("Failed to load users", error);
      }
    };

    loadUsers();
  }, []);

  return (
    <div className="p-4">
      <h2 className="mb-4 text-2xl font-bold">All Users</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow">
          <thead>
            <tr className="text-sm text-left text-gray-600 uppercase bg-gray-100">
              <th className="p-3">Profile</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Type</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user, index) => (
                <tr key={index} className="text-sm border-b hover:bg-gray-50">
                  <td className="p-3">
                    <img
                      src={user.profilePicture}
                      alt="Profile"
                      className="object-cover w-10 h-10 rounded-full"
                    />
                  </td>
                  <td className="p-3 font-medium">
                    {user.firstName} {user.lastName}
                  </td>
                  <td className="p-3">{user.email}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        user.type === "admin"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {user.type}
                    </span>
                  </td>
                  <td className="p-3">
                    {user.isBlocked ? (
                      <span className="font-semibold text-red-600">Blocked</span>
                    ) : (
                      <span className="font-semibold text-green-600">Active</span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="p-4 text-center text-gray-500" colSpan="5">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
