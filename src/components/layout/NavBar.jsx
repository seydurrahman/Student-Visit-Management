import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { authService } from "../../services/authService";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isAdmin = authService.isAuthenticated();
  const isAdminRoute = location.pathname.startsWith("/admin");

  const handleLogout = () => {
    authService.logout();
    navigate("/admin");
  };

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <nav className="bg-white shadow-lg border-b border-gray-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 flex items-center">
              <div className="py-3 px-3 bg-primary-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-md">
                  STUDENT VISIT MANAGEMENT
                </span>
              </div>
            </Link>

            {/* Hamburger button */}
            <div className="flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-700 hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-600"
              >
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {isOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex md:items-center md:space-x-4">
              {isAdmin ? (
                <>
                <div class="relative p-[2px] rounded-xl overflow-hidden">
                  <div class="absolute inset-0 bg-[conic-gradient(#a855f7,#3b82f6,#06b6d4,#a855f7)] animate-rotate-gradient"></div>
                  <div class="relative bg-white rounded-xl px-4 py-2">
                    <Link to="/admin/dashboard">Dashboard</Link>
                  </div>
                </div>
                <div class="relative p-[2px] rounded-xl overflow-hidden">
                  <div class="absolute inset-0 bg-[conic-gradient(#a855f7,#3b82f6,#06b6d4,#a855f7)] animate-rotate-gradient"></div>
                  <div class="relative bg-white rounded-xl px-4 py-2">
                    <button onClick={handleLogout}>Logout</button>
                  </div>
                </div>
                  
                </>
              ) : isAdminRoute ? (
                <div class="relative p-[2px] rounded-xl overflow-hidden">
                  <div class="absolute inset-0 bg-[conic-gradient(#a855f7,#3b82f6,#06b6d4,#a855f7)] animate-rotate-gradient"></div>
                  <div class="relative bg-white rounded-xl px-4 py-2">
                    <Link to="/">Student Portal</Link>
                  </div>
                </div>
              ) : (
                <>
                  <div class="relative p-[2px] rounded-xl overflow-hidden">
                    <div class="absolute inset-0 bg-[conic-gradient(#a855f7,#3b82f6,#06b6d4,#a855f7)] animate-rotate-gradient"></div>
                    <div class="relative bg-white rounded-xl px-4 py-2">
                      <Link to="/">New Visit</Link>
                    </div>
                  </div>

                  <div class="relative p-[2px] rounded-xl overflow-hidden">
                    <div class="absolute inset-0 bg-[conic-gradient(#a855f7,#3b82f6,#06b6d4,#a855f7)] animate-rotate-gradient"></div>
                    <div class="relative bg-white rounded-xl px-4 py-2">
                      <Link to="/visits">View Visits</Link>
                    </div>
                  </div>

                  <div class="relative p-[2px] rounded-xl overflow-hidden">
                    <div class="absolute inset-0 bg-[conic-gradient(#a855f7,#3b82f6,#06b6d4,#a855f7)] animate-rotate-gradient"></div>
                    <div class="relative bg-white rounded-xl px-4 py-2">
                      <Link to="/admin">Admin Login</Link>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-screen" : "max-h-0"
          }`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            {isAdmin ? (
              <>
                <Link
                  to="/admin/dashboard"
                  className="block text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="block text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-base font-medium"
                >
                  Logout
                </button>
              </>
            ) : isAdminRoute ? (
              <Link
                to="/"
                className="block text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                Student Portal
              </Link>
            ) : (
              <>
                <Link
                  to="/"
                  className="block text-gray-700 hover:text-white hover:bg-primary-600 px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  New Visit
                </Link>
                <Link
                  to="/visits"
                  className="block text-gray-700 hover:text-white hover:bg-primary-600 px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  View Visits
                </Link>
                <Link
                  to="/admin"
                  className="block text-gray-700 hover:text-white hover:bg-primary-600 px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Admin Login
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
