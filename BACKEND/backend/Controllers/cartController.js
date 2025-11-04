const userModel = require("../Models/userModel");

// 🛍️ Add to Cart

// 🛒 Add to Cart
exports.addToCart = async (req, res) => {
  try {
    const { userId, itemId, size } = req.body;
    console.log("🛒 addToCart called:", { userId, itemId, size });

    if (!userId) return res.json({ success: false, message: "Missing userId" });
    if (!itemId || !size) return res.json({ success: false, message: "Missing item or size" });

    const user = await userModel.findById(userId);
    if (!user) return res.json({ success: false, message: "User not found" });

    const cartData = user.cartData || {};

    if (!cartData[itemId]) cartData[itemId] = {};
    cartData[itemId][size] = (cartData[itemId][size] || 0) + 1;

    user.cartData = cartData;
    user.markModified("cartData");
    await user.save();

    // ✅ Verify immediately from DB
    const updatedUser = await userModel.findById(userId);
    console.log("🧾 Mongo after save:", updatedUser.cartData);

    res.json({ success: true, message: "Item added to cart", cartData: updatedUser.cartData });
  } catch (error) {
    console.error("Add to Cart Error:", error);
    res.json({ success: false, message: error.message });
  }
};


// 🛒 Get User Cart
exports.getUserCart = async (req, res) => {
  try {
    console.log("📦 getUserCart called:", req.body);
    const { userId } = req.body;
    const user = await userModel.findById(userId);

    if (!user) return res.json({ success: false, message: "User not found" });

    res.json({ success: true, cartData: user.cartData || {} });
  } catch (error) {
    console.error("Get Cart Error:", error);
    res.json({ success: false, message: error.message });
  }
};

// 🔄 Update Cart
exports.updateCart = async (req, res) => {
  try {
    const { userId, itemId, size, quantity } = req.body;

    const user = await userModel.findById(userId);
    if (!user) return res.json({ success: false, message: "User not found" });

    const cartData = user.cartData || {};

    if (quantity <= 0) {
      delete cartData[itemId]?.[size];
      if (Object.keys(cartData[itemId] || {}).length === 0) delete cartData[itemId];
    } else {
      if (!cartData[itemId]) cartData[itemId] = {};
      cartData[itemId][size] = quantity;
    }

    user.cartData = cartData;
    await user.save();

    res.json({ success: true, message: "Cart updated", cartData });
  } catch (error) {
    console.error("Update Cart Error:", error);
    res.json({ success: false, message: error.message });
  }
};
