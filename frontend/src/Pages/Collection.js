import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { ShopContext } from "../Context/ShopContext";

const Collection = () => {
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [selectedType, setSelectedType] = useState([]);

  const { products } = useContext(ShopContext);

  const categories = ["Men", "Women", "Kid"];
  const types = ["Topwear", "Bottomwear", "Winterwear"];

  // ✅ Handle category filter
  const handleCategoryChange = (cat) => {
    setSelectedCategory((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  // ✅ Handle type filter
  const handleTypeChange = (type) => {
    setSelectedType((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  // ✅ Filter logic
  const filteredProducts = products.filter(
    (p) =>
      (selectedCategory.length === 0 || selectedCategory.includes(p.category)) &&
      (selectedType.length === 0 || selectedType.includes(p.subCategory))
  );

  return (
    <div className="min-h-screen bg-white">
      {/* --- Header --- */}
      <div className="flex justify-between items-center px-8 mt-8 mb-0">
        <h1 className="w-max mx-auto text-2xl font-light tracking-wide uppercase flex items-center gap-3">
          All <span className="font-bold">Collections</span>
          <span className="w-10 h-[2px] bg-gray-800"></span>
        </h1>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <label htmlFor="sort">Sort by:</label>
          <select
            id="sort"
            className="border border-gray-300 rounded-sm py-3 px-10 focus:outline-none focus:ring-1 focus:ring-gray-500"
          >
            <option>Price: Low To High</option>
            <option>Price: High To Low</option>
            <option>Newest Arrivals</option>
          </select>
        </div>
      </div>

      {/* --- Main Content --- */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex gap-10">
        {/* --- Sidebar Filters --- */}
        <aside className="w-64 shrink-0">
          <h2 className="text-lg font-semibold mb-2 uppercase">Filters</h2>

          {/* Categories */}
          <div className="mb-8 border border-gray-200 rounded p-4">
            <h3 className="text-sm font-medium mb-3 uppercase text-gray-700">
              Categories
            </h3>
            {categories.map((cat) => (
              <label
                key={cat}
                className="flex items-center gap-2 cursor-pointer text-sm mb-1"
              >
                <input
                  type="checkbox"
                  checked={selectedCategory.includes(cat)}
                  onChange={() => handleCategoryChange(cat)}
                  className="w-4 h-4"
                />
                {cat}
              </label>
            ))}
          </div>

          {/* Types */}
          <div className="border border-gray-200 rounded p-4">
            <h3 className="text-sm font-medium mb-3 uppercase text-gray-700">
              Type
            </h3>
            {types.map((type) => (
              <label
                key={type}
                className="flex items-center gap-2 text-sm mb-1"
              >
                <input
                  type="checkbox"
                  checked={selectedType.includes(type)}
                  onChange={() => handleTypeChange(type)}
                  className="w-4 h-4"
                />
                {type}
              </label>
            ))}
          </div>
        </aside>

        {/* --- Product Grid --- */}
        <main className="flex-1">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
            {filteredProducts.map((item, index) => (
              <div key={index} className="flex flex-col group cursor-pointer">
                <div className="overflow-hidden rounded-md border border-gray-200">
                  <Link to={`/product/${item._id}`}>
                    <img
                      src={
                        Array.isArray(item.image)
                          ? item.image[0] // ✅ show first image if array
                          : item.image || "https://via.placeholder.com/300"
                      }
                      alt={item.name}
                      className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) =>
                        (e.target.src = "https://via.placeholder.com/300")
                      }
                    />
                  </Link>
                </div>
                <h3 className="mt-3 text-sm font-medium text-gray-900">
                  {item.name}
                </h3>
                <p className="text-gray-700 text-sm">₹{item.price}</p>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="text-center text-gray-500 mt-8">
              No products found.
            </p>
          )}
        </main>
      </div>
    </div>
  );
};

export default Collection;
