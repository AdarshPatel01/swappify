import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { currentUser, userProfile, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-lg py-4 px-6 sticky top-0 z-50 border-b border-purple-100">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-teal-500 rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent">
            Swappify
          </h1>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-gray-700 hover:text-teal-600 font-medium transition-colors duration-200"
          >
            Home
          </Link>

          {currentUser && (
            <>
              <Link
                to="/dashboard"
                className="text-gray-700 hover:text-teal-600 font-medium transition-colors duration-200"
              >
                Dashboard
              </Link>
              <Link
                to="/myswaps"
                className="text-gray-700 hover:text-teal-600 font-medium transition-colors duration-200"
              >
                My Swaps
              </Link>
              <Link
                to="/wallet"
                className="text-gray-700 hover:text-teal-600 font-medium transition-colors duration-200 flex items-center gap-1"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                </svg>
                Wallet
              </Link>
              <Link
                to="/add"
                className="text-gray-700 hover:text-teal-600 font-medium transition-colors duration-200"
              >
                Post Item & Skills
              </Link>
              <Link
                to="/profile"
                className="text-gray-700 hover:text-teal-600 font-medium transition-colors duration-200 flex items-center gap-1"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
                Profile
              </Link>
            </>
          )}

          {/* Auth Buttons */}
          {currentUser ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600 hidden md:block">
                Welcome, <span className="font-semibold text-purple-600">{userProfile?.name || 'User'}</span>
              </span>
              <button
                onClick={handleLogout}
                className="bg-gradient-to-r from-purple-600 to-teal-600 text-white px-5 py-2 rounded-xl font-medium hover:from-purple-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-gradient-to-r from-purple-600 to-teal-600 text-white px-5 py-2 rounded-xl font-medium hover:from-purple-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
