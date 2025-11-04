const express = require("express");
const upload = require("../Middleware/multer");
const {
  addProducts,
  deleteProducts,
  getIdProducts,
  getAllProducts,
} = require("../Controllers/productController");

const productRouter = express.Router();

productRouter.post(
  "/add",
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]),
  addProducts
);

productRouter.delete("/remove/:id", deleteProducts);
productRouter.get("/single/:id", getIdProducts);
productRouter.get("/list", getAllProducts);

module.exports = productRouter;
