const Product = require("../Models/productModel");
const cloudinary = require("cloudinary").v2;

// ➤ Add Product
exports.addProducts = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      bestSeller,
    } = req.body;

    // ✅ Validate required fields
    if (!name || !price || !category || !subCategory) {
      return res.json({ success: false, message: "All required fields missing" });
    }

    // ✅ Handle uploaded images
    const files = [req.files.image1, req.files.image2, req.files.image3, req.files.image4]
      .filter(Boolean)
      .flat();

    const imageUrls = await Promise.all(
      files.map(async (file) => {
        const upload = await cloudinary.uploader.upload(file.path, {
          resource_type: "image",
        });
        return upload.secure_url;
      })
    );

    const product = new Product({
      name,
      description,
      price: Number(price),
      category,
      subCategory,
      sizes: JSON.parse(sizes || "[]"),
      bestSeller: bestSeller === "true",
      image: imageUrls,
      date: new Date(),
    });

    await product.save();

    res.json({ success: true, message: "✅ Product added successfully!", product });
  } catch (error) {
    console.error("Add Product Error:", error);
    res.json({ success: false, message: error.message });
  }
};

// ➤ Delete Product
exports.deleteProducts = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, message: "🗑️ Product deleted successfully" });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

// ➤ Get Single Product
exports.getIdProducts = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.json({ success: false, message: "Product not found" });
    res.json({ success: true, product });
  } catch (err) {
    res.json({ success: false, message: err.message });
  }
};

// ➤ Get All Products (Main Fix)
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json({ success: true, getAllProducts: products });
  } catch (err) {
    console.error("Get All Products Error:", err);
    res.status(500).json({ success: false, message: "Server error", err });
  }

};
