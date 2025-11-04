import React, { useEffect, useState, createContext } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  
 const navigate=useNavigate()
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [orders, setOrders] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
 

  const backend_url = process.env.REACT_APP_BACKEND_URL || "http://localhost:5000";
  const delivery_fee = 10;

  // 🛍️ Get all products
  const getProductsData = async () => {
    try {
      const response = await axios.get(`${backend_url}/product/list`);
      if (response.data.success) {
        setProducts(response.data.getAllProducts.reverse());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Failed to load products");
    }
  };

  // 🛒 Add to cart
  // 🛒 Add to cart
const addToCart = async (itemId, size) => {
  if (!size) {
    toast.error("Please select a size");
    return;
  }

  // 🧠 Decode token to get userId (if logged in)
  let userId;
  if (token) {
    try {
      const decoded = JSON.parse(atob(token.split(".")[1]));
      userId = decoded.id;
      console.log("✅ Decoded token:", decoded);
    } catch (err) {
      console.error("❌ Token decode failed:", err);
    }
  }

  let newCart = structuredClone(cartItems);
  if (!newCart[itemId]) newCart[itemId] = {};
  newCart[itemId][size] = (newCart[itemId][size] || 0) + 1;
  setCartItems(newCart);

  console.log("🛒 addToCart called:", { userId, itemId, size });

  // ✅ If logged in, sync with backend
  if (token && userId) {
    try {
      const res = await axios.post(
        `${backend_url}/cart/add-cart`,
        { userId, itemId, size },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) toast.success("🛒 Added to cart");
      else toast.error(res.data.message || "Add to cart failed");
    } catch (err) {
      console.error("❌ Add to cart error:", err);
      toast.error("Server error adding to cart");
    }
  }
};


  // 🧺 Get user cart from DB
  const getUserCart = async (tokenParam) => {
    try {
      const res = await axios.post(
        `${backend_url}/cart/get-cart`,
        {},
        {
          headers: {
            Authorization: `Bearer ${tokenParam}`,
          },
        }
      );

      if (res.data.success) {
        setCartItems(res.data.cartData || {});
      } else {
        toast.error(res.data.message || "Failed to fetch cart");
      }
    } catch (err) {
      console.error("Get cart error:", err);
    }
  };

  // 🔄 Update cart quantity
  const updateQuantity = async (itemId, size, quantity) => {
    let updatedCart = structuredClone(cartItems);
    if (quantity <= 0) {
      delete updatedCart[itemId][size];
      if (Object.keys(updatedCart[itemId]).length === 0) delete updatedCart[itemId];
    } else {
      if (!updatedCart[itemId]) updatedCart[itemId] = {};
      updatedCart[itemId][size] = quantity;
    }

    setCartItems(updatedCart);

    if (token) {
      try {
        await axios.post(
          `${backend_url}/cart/update-cart`,
          { itemId, size, quantity },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } catch (err) {
        console.error("Update cart error:", err);
      }
    }
  };

  // 🧮 Get total item count
  const getCartCount = () => {
    let total = 0;
    for (const id in cartItems) {
      for (const size in cartItems[id]) {
        total += cartItems[id][size];
      }
    }
    return total;
  };

  // 💰 Get total cart amount
  const getCartAmount = () => {
    let amount = 0;
    for (const id in cartItems) {
      const product = products.find((p) => p._id === id);
      if (product) {
        for (const size in cartItems[id]) {
          amount += product.price * cartItems[id][size];
        }
      }
    }
    return amount;
  };

  // 🚚 Place order (frontend simulation)
  // 🚚 Place order and save to backend
const placeOrder = async (deliveryInfo) => {
  if (Object.keys(cartItems).length === 0) {
    toast.error("Cart is empty!");
    return;
  }

  const amount = getCartAmount() + delivery_fee;

  try {
    // ✅ Decode token to get userId
    const decoded = JSON.parse(atob(token.split(".")[1]));
    const userId = decoded.id;

    const orderData = {
      userId,
      items: Object.entries(cartItems).map(([id, sizes]) => ({
        productId: id,
        sizes,
      })),
      amount,
      address: deliveryInfo,
    };

    // ✅ Send to backend
    const res = await axios.post(`${backend_url}/order/place-order`, orderData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.data.status) {
      toast.success("✅ Order placed successfully!");
      setCartItems({});
      navigate("/OrderPage");
    } else {
      toast.error(res.data.message || "Order failed");
    }
  } catch (err) {
    console.error("Order placement failed:", err);
    toast.error("Server error while placing order");
  }
};
// 🧾 Get all user orders
const getUserOrders = async () => {
  if (!token) return;

  try {
    const decoded = JSON.parse(atob(token.split(".")[1]));
    const userId = decoded.id;

    const res = await axios.get(`${backend_url}/order/get-userorders`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (res.data.success) {
      setOrders(res.data.orders || []);
      console.log("✅ User orders fetched:", res.data.orders);
    } else {
      toast.error(res.data.message || "Failed to load orders");
    }
  } catch (err) {
    console.error("❌ Fetch orders error:", err);
  }
};


  // 🔁 Load data initially
  useEffect(() => {
    getProductsData();
  }, []);

  // 🧠 Load cart when token changes
  useEffect(() => {
    if (token) {
      getUserCart(token);
    } else {
      const savedToken = localStorage.getItem("token");
      if (savedToken) {
        setToken(savedToken);
        getUserCart(savedToken);
      }
    }
  }, [token]);

  const value = {
    products,
    cartItems,
    addToCart,
    getCartCount,
    getCartAmount,
    updateQuantity,
    setToken,
    token,
    removeCartItems: updateQuantity,
    getUserCart,
    orders,
    placeOrder,
    getUserOrders
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};
