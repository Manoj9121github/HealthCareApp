import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // Check login state on mount
  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsLoggedIn(!!user); // true if user exists
  }, []);

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-blue-50 to-blue-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              Healthify
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link to="/" className="text-gray-700 hover:text-blue-500 font-medium">
              Home
            </Link>
            <Link to="/doctors" className="text-gray-700 hover:text-blue-500 font-medium">
              Doctors
            </Link>
            <Link to="/clients" className="text-gray-700 hover:text-blue-500 font-medium">
              Clients
            </Link>
            <Link to="/PatientRegForm" className="text-gray-700 hover:text-blue-500 font-medium">
              Book an Appointment
            </Link>

            {/* Conditional Login / Logout */}
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition"
              >
                Login / Sign Up
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-blue-500 focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-inner">
          <Link to="/" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">
            Home
          </Link>
          <Link to="/doctors" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">
            Doctors
          </Link>
          <Link to="/clients" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">
            Clients
          </Link>
          <Link to="/PatientRegForm" className="block px-4 py-2 text-gray-700 hover:bg-blue-50">
            Book an Appointment
          </Link>

          {/* Conditional Login / Logout */}
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="block w-full px-4 py-2 text-white bg-red-500 hover:bg-red-600"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="block px-4 py-2 text-white bg-blue-500 hover:bg-blue-600"
            >
              Login / Sign Up
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
