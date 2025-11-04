import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Sidebar from "./Components/Sidebar";
import AddItems from "./pages/AddItems";
import List from "./pages/List";
import Orders from "./pages/Orders";
import Login from "./Components/Login";


export const backend_url = "http://localhost:5000";

function App() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    // Load token from localStorage when app loads
    const savedToken = localStorage.getItem("adminToken");
    if (savedToken) setToken(savedToken);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setToken(null);
  };

  return (
    <BrowserRouter>
      {token ? (
        <div className="flex">
          {/* Sidebar */}
          <Sidebar />

          {/* Main content */}
          <div className="flex-1 ml-60 p-5 relative">
            <button
              onClick={handleLogout}
              className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
            >
              Logout
            </button>

            <Routes>
              <Route path="/add" element={<AddItems />} />
              <Route path="/list" element={<List />} />
              <Route path="/order" element={<Orders />} />
              {/* redirect anything else to /add */}
              <Route path="*" element={<Navigate to="/add" />} />
            </Routes>
          </div>
        </div>
      ) : (
        <Routes>
          <Route path="/" element={<Login setToken={setToken} />} />
          {/* redirect unknown paths to login */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}

export default App;
