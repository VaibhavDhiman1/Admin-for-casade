import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Testimonials from "./pages/Testimonials";
import Materials from "./pages/Materials";
import Comments from "./pages/Comments";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const backendUrl = import.meta.env.VITE_BACKEND_URL;
export const currency = '₹';

const App = () => {
  // const [token, setToken] = useState(localStorage.getItem('token') || '');
  // Temporarily give it a fake token to bypass login for testing
const [token, setToken] = useState('FAKE_TOKEN_FOR_TESTING');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // State for sidebar

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  if (!token) {
    return (
      <>
        <ToastContainer />
        <Login setToken={setToken} />
      </>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <ToastContainer />
      <Navbar setToken={setToken} setIsSidebarOpen={setIsSidebarOpen} />
      <hr className="border-gray-300" />
      <div className="flex w-full">
        <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
        <main className="flex-grow p-4 sm:p-6 md:p-8 text-gray-800">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard token={token} />} />
            <Route path="/users" element={<Users token={token} />} />
            <Route path="/testimonials" element={<Testimonials token={token} />} />
            <Route path="/comments" element={<Comments token={token} />} />
            <Route path="/materials" element={<Materials token={token} />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;