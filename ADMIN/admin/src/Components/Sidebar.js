import React from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="fixed left-0 top-0 h-screen w-60 bg-gray-50 border-r-2 border-gray-200 flex flex-col">
      <h1 className="text-center text-2xl font-bold text-gray-800 py-6 tracking-wide">
        FOREVER.
      </h1>
      <div className="border-b-2 border-gray-300 mb-6 mx-4"></div>

      <div className="flex flex-col items-center space-y-4">
        <NavLink
          to="/add"
          className={({ isActive }) =>
            `w-40 text-center border-2 rounded-md py-2 font-semibold transition duration-300 ${
              isActive
                ? "bg-pink-200 border-pink-400 text-gray-800"
                : "bg-white hover:bg-gray-100 border-gray-300 text-gray-700"
            }`
          }
        >
          Add Items
        </NavLink>

        <NavLink
          to="/list"
          className={({ isActive }) =>
            `w-40 text-center border-2 rounded-md py-2 font-semibold transition duration-300 ${
              isActive
                ? "bg-pink-200 border-pink-400 text-gray-800"
                : "bg-white hover:bg-gray-100 border-gray-300 text-gray-700"
            }`
          }
        >
          List
        </NavLink>

        <NavLink
          to="/order"
          className={({ isActive }) =>
            `w-40 text-center border-2 rounded-md py-2 font-semibold transition duration-300 ${
              isActive
                ? "bg-pink-200 border-pink-400 text-gray-800"
                : "bg-white hover:bg-gray-100 border-gray-300 text-gray-700"
            }`
          }
        >
          Orders
        </NavLink>
      </div>
    </div>
  );
}

export default Sidebar;
