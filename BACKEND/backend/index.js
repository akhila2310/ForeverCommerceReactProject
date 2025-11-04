const express = require("express");
const cors = require("cors");
const connectCloudinary = require("./Config/cloudinary");
const mongoDB = require("./Config/mongodb");
const productRouter = require("./Routers/productRouter");
const userRouter = require("./Routers/userRoutes");
const orderRouter = require("./Routers/orderRoutes");
const cartRouter = require("./Routers/cartRoutes");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// 🟢 Connect DB + Cloudinary
connectCloudinary();
mongoDB();

// 🟢 Middleware
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  })
);

// 🟢 Serve uploads
app.use("/uploads", express.static("uploads"));

// 🟢 Routes
app.use("/product", productRouter);
app.use("/api/users", userRouter);
app.use("/order", orderRouter);
app.use("/cart", cartRouter);

// 🟢 Start
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
