import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../Context/ShopContext";

export default function CartPage() {
  const { cartItems, products, updateQuantity, removeCartItems, getCartAmount } =
    useContext(ShopContext);

  const subtotal = getCartAmount();
  const shipping = 0;
  const total = subtotal + shipping;

  // Convert cartItems object to array
  const cartList = Object.entries(cartItems || [])
    .flatMap(([productId, sizes]) =>
      Object.entries(sizes).map(([size, quantity]) => ({
        productId,
        size,
        quantity,
      }))
    )
    .filter((item) => item.quantity > 0);

  return (
    <div className="min-h-screen bg-white px-6 md:px-20 py-10">
      <h2 className="text-lg font-light tracking-wide uppercase mb-4">
        YOUR <span className="font-semibold">CART</span>
        <span className="ml-3 w-10 h-[2px] bg-gray-800 inline-block align-middle"></span>
      </h2>

      {/* Cart Items Section */}
      <div className="mt-8 space-y-5">
        {cartList.length > 0 ? (
          cartList.map((item) => {
            const product = products.find((p) => p._id === item.productId);
            if (!product) return null;
            return (
              <div
                key={`${item.productId}-${item.size}`}
                className="flex items-center justify-between border-b border-gray-200 pb-5"
              >
                {/* Product Info */}
                <div className="flex items-center gap-4 w-1/2">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-24 h-28 object-cover rounded-md"
                  />
                  <div>
                    <h3 className="text-gray-800 font-medium text-base">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 mt-2">${product.price}</p>
                    <p className="text-gray-600 mt-1 text-sm">Size: {item.size}</p>
                  </div>
                </div>

                {/* Quantity Input */}
                <div className="flex justify-center w-1/4">
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateQuantity(item.productId, item.size, e.target.value)
                    }
                    className="w-16 border border-gray-300 rounded-md px-2 py-1 text-center focus:outline-none"
                  />
                </div>

                {/* Delete Button */}
                <div className="flex justify-end w-1/4">
                  <button
                    onClick={() => removeCartItems(item.productId, item.size)}
                    className="text-gray-400 hover:text-red-500 text-xl"
                    title="Remove item"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-gray-500 mt-10 text-center">
            Your cart is empty.
          </p>
        )}
      </div>

      {/* Totals Section */}
      {cartList.length > 0 && (
        <div className="mt-10 border border-gray-200 p-6 rounded-md max-w-md mx-auto">
          <h3 className="text-lg font-semibold uppercase tracking-wide border-b border-gray-200 pb-3">
            Cart <span className="font-bold">Totals</span>
          </h3>

          <div className="mt-5 text-gray-700 text-sm space-y-3">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping Fee</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-3 font-medium">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <Link to="/Deliveryinfo">
            <button className="mt-6 w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition-all">
              Proceed to Checkout
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
