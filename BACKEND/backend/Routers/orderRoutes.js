const express = require('express');
const { placeOrder, listAllOrders, getUserOrders } = require('../Controllers/orderController');
const auth = require('../Middleware/auth'); // ✅ Import auth middleware

const orderRouter = express.Router();

// ✅ User places an order (protected)
orderRouter.post('/place-order', auth, placeOrder);

// ✅ Admin lists all orders (protected)
orderRouter.get('/list-order', auth, listAllOrders);

// ✅ Get orders for the logged-in user (protected)
// ❌ Removed :userId — it comes from token now
orderRouter.get('/get-userorders', auth, getUserOrders);

module.exports = orderRouter;
