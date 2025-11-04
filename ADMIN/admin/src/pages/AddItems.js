import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { backend_url } from "../App";

const AddItems = () => {
  const [images, setImages] = useState([null, null, null, null]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [bestSeller, setBestSeller] = useState(false);
  const [sizes, setSizes] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      const token = localStorage.getItem("adminToken");
      
      // Validate required fields
      if (!name || !price || !category || !subCategory) {
        toast.error("Please fill all required fields");
        setLoading(false);
        return;
      }

      // Check if at least one image is uploaded
      if (images.every(img => img === null)) {
        toast.error("Please upload at least one image");
        setLoading(false);
        return;
      }

      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestSeller", bestSeller);
      formData.append("sizes", JSON.stringify(sizes));
      
      // Append images
     
images.forEach((image, index) => {
  if (image) formData.append(`image${index + 1}`, image);
});


      console.log("Sending request to backend...");

      // Try different endpoints - use the one that matches your backend
     const response = await axios.post(
  `${backend_url}/product/add`,
  formData,
  {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  }
);

      console.log("Response received:", response.data);
console.log(backend_url)
      if (response.data.success) {
        toast.success(response.data.message || "✅ Product added successfully!");

        // Reset form
        setName("");
        setDescription("");
        setPrice("");
        setCategory("");
        setSubCategory("");
        setBestSeller(false);
        setImages([null, null, null, null]);
        setSizes([]);

        setTimeout(() => navigate("/List"), 2000);
      } else {
        toast.error(response.data.message || "❌ Failed to add product");
      }
    } catch (err) {
      console.error("Error adding product:", err);
      
      // More specific error messages
      if (err.response?.status === 404) {
        toast.error("❌ API endpoint not found. Check backend URL.");
      } else if (err.response?.status === 401) {
        toast.error("❌ Unauthorized. Please login again.");
      } else if (err.response?.status === 500) {
        toast.error("❌ Server error. Check backend console.");
      } else {
        toast.error(err.response?.data?.message || "⚠️ Server error!");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (index, file) => {
    const updated = [...images];
    updated[index] = file;
    setImages(updated);
  };

  return (
    <div className="p-6">
      <ToastContainer position="top-center" autoClose={3000} />
      <h1 className="text-2xl font-bold mb-6">Add New Product</h1>
      
      <form onSubmit={onSubmitHandler} className="text-gray-700">
        {/* Image Upload Section */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-3">Upload Images</h2>
          <div className="flex gap-4 flex-wrap">
            {images.map((img, index) => (
              <label
                key={index}
                className="border-dashed border-2 border-gray-400 h-24 w-24 flex items-center justify-center cursor-pointer text-gray-500 overflow-hidden rounded-lg hover:border-gray-600 transition-colors"
              >
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => handleImageChange(index, e.target.files[0])}
                />
                {img ? (
                  <img
                    src={URL.createObjectURL(img)}
                    alt={`preview-${index}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="text-center">
                    <div className="text-2xl">+</div>
                    <div className="text-xs mt-1">Upload</div>
                  </div>
                )}
              </label>
            ))}
          </div>
        </div>

        {/* Product Name */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Product Name *</label>
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            type="text"
            placeholder="Enter product name"
            className="border-2 border-gray-300 h-10 w-full max-w-md pl-3 rounded focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        {/* Product Description */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Product Description</label>
          <textarea
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            placeholder="Enter product description"
            className="border-2 border-gray-300 h-20 w-full max-w-md pl-3 pt-2 rounded focus:outline-none focus:border-blue-500 resize-vertical"
          />
        </div>

        {/* Category, SubCategory, Price */}
        <div className="flex gap-6 mb-4 flex-wrap">
          <div>
            <label className="block font-semibold mb-2">Category *</label>
            <select
              className="border-2 border-gray-300 h-10 w-40 rounded px-2 focus:outline-none focus:border-blue-500"
              onChange={(e) => setCategory(e.target.value)}
              value={category}
              required
            >
              <option value="">Select Category</option>
              <option value="Men">Men</option>
              <option value="Women">Women</option>
              <option value="Kids">Kids</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2">SubCategory *</label>
            <select
  className="border-2 border-gray-300 h-10 w-40 rounded px-2 focus:outline-none focus:border-blue-500"
  onChange={(e) => setSubCategory(e.target.value)}
  value={subCategory}
  required
>
  <option value="">Select SubCategory</option>
  <option value="Topwear">Topwear</option>
  <option value="Bottomwear">Bottomwear</option>
  <option value="Winterwear">Winterwear</option>
</select>
          </div>

          <div>
            <label className="block font-semibold mb-2">Price ($) *</label>
            <input
              type="number"
              value={price}
              min="1"
              max="10000"
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter price"
              className="border-2 border-gray-300 h-10 w-40 pl-3 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>
        </div>

        {/* Product Sizes */}
        <div className="mb-4">
          <label className="block font-semibold mb-2">Available Sizes</label>
          <div className="flex gap-3">
            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <button
                key={size}
                type="button"
                onClick={() =>
                  setSizes((prev) =>
                    prev.includes(size)
                      ? prev.filter((s) => s !== size)
                      : [...prev, size]
                  )
                }
                className={`border-2 h-10 w-14 font-semibold rounded transition-colors ${
                  sizes.includes(size)
                    ? "border-gray-800 bg-gray-800 text-white"
                    : "border-gray-300 hover:border-gray-400"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Best Seller Checkbox */}
        <div className="mb-6 flex items-center">
          <input
            type="checkbox"
            id="bestSeller"
            checked={bestSeller}
            onChange={() => setBestSeller((prev) => !prev)}
            className="h-5 w-5 text-blue-600 focus:ring-blue-500"
          />
          <label htmlFor="bestSeller" className="ml-2 font-semibold">
            Mark as Best Seller
          </label>
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={loading}
            className={`bg-black text-white w-32 h-12 rounded font-semibold hover:bg-gray-800 transition flex items-center justify-center ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Adding...
              </>
            ) : (
              "Add Product"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddItems;