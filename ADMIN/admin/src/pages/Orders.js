import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const backend_url =
    process.env.REACT_APP_BACKEND_URL || "http://localhost:5000";
  const adminToken = localStorage.getItem("adminToken");

  const fetchAllOrders = async () => {
    try {
      const res = await axios.get(`${backend_url}/order/list-order`, {
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
      });

      if (res.data.success) {
        setOrders(res.data.orders.reverse());
      } else {
        toast.error(res.data.message || "Failed to fetch orders");
      }
    } catch (error) {
      console.error("Admin order fetch error:", error);
      toast.error("Server error fetching orders");
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">All Orders (Admin)</h2>

      {orders.length === 0 ? (
        <p className="text-gray-500">No orders found</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="border rounded-2xl p-4 bg-white shadow-sm"
            >
              <div className="flex justify-between items-center">
                <p className="font-medium text-gray-800">
                  🧾 {order._id} — ₹{order.amount}
                </p>
                <p className="text-sm text-gray-500">
                  {new Date(order.date).toLocaleString()}
                </p>
              </div>

              <p className="mt-1 text-sm text-gray-700">
                <span className="font-semibold">User:</span> {order.userId}
              </p>

              {/* ✅ Fixed address display */}
              {order.address ? (
                <div className="text-sm text-gray-700 mt-1 leading-relaxed">
                  <span className="font-semibold">Address:</span>{" "}
                  {order.address.firstName} {order.address.lastName},{" "}
                  {order.address.address}, {order.address.city},{" "}
                  {order.address.state} - {order.address.zip}
                  <br />
                  📞 {order.address.phone} | 💳 {order.address.paymentMethod}
                </div>
              ) : (
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Address:</span> Not provided
                </p>
              )}

              <p className="text-sm text-gray-700 mt-1">
                <span className="font-semibold">Payment:</span>{" "}
                {order.paymentMethod} {order.payment ? "✅" : "❌"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
