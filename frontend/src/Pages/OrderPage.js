import React, { useContext, useEffect } from "react";
import { ShopContext } from "../Context/ShopContext";

const OrderPage = () => {
  const { orders, products, getUserOrders } = useContext(ShopContext);

  useEffect(() => {
    getUserOrders(); // ✅ Load orders on mount
  }, []);

  console.log("📦 Orders:", orders);
  

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-8 bg-white min-h-screen">
      <h2 className="text-lg font-semibold tracking-wide uppercase mb-4">
        My <span className="font-light">Orders</span>
      </h2>

      {orders.length === 0 ? (
        <p className="text-gray-600">You have no orders yet.</p>
      ) : (
        <div className="space-y-8">
          {orders.map((order, index) => (
            <div key={index} className="border p-4 rounded-md bg-gray-50 shadow-sm">
              <div className="flex justify-between items-center mb-3">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold">Order ID:</span> {order._id}
                </p>
                <p className="text-sm font-medium text-yellow-600">
                  {order.status || "Pending"}
                </p>
              </div>

              {order.items.map((item, i) => {
                const product = products.find((p) => p._id === item.productId);
                const totalQty = Object.values(item.sizes).reduce((a, b) => a + b, 0);
                return (
                  <div key={i} className="flex justify-between py-2 border-t">
                    <div>
                      <p>{product?.name || "Unknown Product"}</p>
                      <p className="text-sm text-gray-600">
                        Qty: {totalQty} | Sizes: {Object.keys(item.sizes).join(", ")}
                      </p>
                    </div>
                    <p>₹{product?.price * totalQty}</p>
                  </div>
                );
              })}

              <div className="flex justify-end mt-4 font-semibold">
                Total: ₹{order.amount}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderPage;
