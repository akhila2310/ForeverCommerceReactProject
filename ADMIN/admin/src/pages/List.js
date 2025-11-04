import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { backend_url } from "../App"; // ✅ Make sure App.js exports this correctly

const List = ({ token }) => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch all products
  const listProduct = async () => {
  try {
    setLoading(true);
    const response = await axios.get(`${backend_url}/product/list`);
    console.log("Fetched products:", response.data);

    const data = response.data;

    // ✅ Your backend sends products inside "getAllProducts"
    if (data.success && Array.isArray(data.getAllProducts)) {
      setList(data.getAllProducts.reverse());
    } else {
      toast.error(data.message || "No products found");
      setList([]);
    }
  } catch (error) {
    console.error("Error fetching products:", error);
    toast.error("Server error fetching products");
  } finally {
    setLoading(false);
  }
};


  // ✅ Delete a product by ID
  const removeProducts = async (id) => {
    try {
      const response = await axios.delete(`${backend_url}/product/remove/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data.success) {
        toast.success(response.data.message || "Product deleted successfully");
        listProduct(); // Refresh list
      } else {
        toast.error(response.data.message || "Failed to delete product");
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Server error while deleting product");
    }
  };

  // ✅ Load products when component mounts
  useEffect(() => {
    listProduct();
  }, []);

  return (
    <div className="ml-8 mt-8">
      <h1 className="font-bold text-gray-700 text-xl mb-4">All Product List</h1>

      {loading ? (
        <p className="text-gray-500">Loading products...</p>
      ) : (
        <table className="min-w-full bg-white border border-gray-300 rounded-lg overflow-hidden shadow-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-2 px-4 border-b">Image</th>
              <th className="py-2 px-4 border-b">Name</th>
              <th className="py-2 px-4 border-b">Category</th>
              <th className="py-2 px-4 border-b">Price</th>
              <th className="py-2 px-4 border-b">Action</th>
            </tr>
          </thead>

          <tbody>
            {list.length === 0 ? (
              <tr>
                <td colSpan="5" className="py-4 text-gray-500 text-center">
                  No products found
                </td>
              </tr>
            ) : (
              list.map((item) => (
                <tr key={item._id} className="text-center hover:bg-gray-50 transition">
                  <td className="py-2 px-4 border-b">
                    <img
                      className="w-12 h-12 mx-auto object-cover rounded"
                      src={
                        Array.isArray(item.image)
                          ? item.image[0]
                          : item.image || "https://via.placeholder.com/50"
                      }
                      alt={item.name || "Product"}
                    />
                  </td>
                  <td className="py-2 px-4 border-b">{item.name}</td>
                  <td className="py-2 px-4 border-b">{item.category}</td>
                  <td className="py-2 px-4 border-b">₹{item.price}</td>
                  <td className="py-2 px-4 border-b">
                    <button
                      onClick={() => removeProducts(item._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default List;
