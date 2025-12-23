import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import BackgroundElements from "../components/BackgroundElements";
import { useAuth } from "../contexts/AuthContext";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase";

export default function Home() {
  const [userCount, setUserCount] = useState(0);
  const [itemCount, setItemCount] = useState(0);
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  useEffect(() => {
    // Get real user count from Firestore
    const fetchUserCount = async () => {
      try {
        const usersSnapshot = await getDocs(collection(db, "users"));
        setUserCount(usersSnapshot.size);
      } catch (error) {
        console.error("Error fetching user count:", error);
        // Fallback to 0 if error
        setUserCount(0);
      }
    };

    fetchUserCount();

    // Get real item count from localStorage (items are still stored locally)
    const items = JSON.parse(localStorage.getItem("items") || "[]");
    setItemCount(items.length);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-teal-50 to-purple-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Decorative Elements */}
        <BackgroundElements />

        <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-32">
          <div className="text-center">
            {/* Main Heading */}
            <div className="mb-6 inline-block">
              <div className="flex items-center justify-center gap-3 mb-4 animate-fade-in">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-teal-500 rounded-full flex items-center justify-center shadow-lg animate-float">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </div>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-600 via-teal-600 to-purple-600 bg-clip-text text-transparent mb-4 animate-slide-up">
                Welcome to Swappify
              </h1>
            </div>

            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto mb-4 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Trade what you have. Get what you need.
            </p>
            <p className="text-lg md:text-xl text-teal-600 font-semibold mb-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              No money, just community. 🌱
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-scale-in" style={{ animationDelay: '0.4s' }}>
              {currentUser ? (
                <>
                  <Link
                    to="/dashboard"
                    className="bg-gradient-to-r from-purple-600 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-teal-700 transform transition-all duration-200 hover:scale-[1.02] shadow-lg hover:shadow-xl"
                  >
                    Explore Swaps
                  </Link>
                  <Link
                    to="/add"
                    className="bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-300 hover:border-teal-500 hover:text-teal-600 transform transition-all duration-200 hover:scale-[1.02] shadow-md"
                  >
                    Post an Item
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="bg-gradient-to-r from-purple-600 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-purple-700 hover:to-teal-700 transform transition-all duration-200 hover:scale-[1.02] shadow-lg hover:shadow-xl"
                  >
                    Get Started
                  </Link>
                  <Link
                    to="/login"
                    state={{ showSignup: true }}
                    className="bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-300 hover:border-teal-500 hover:text-teal-600 transform transition-all duration-200 hover:scale-[1.02] shadow-md"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto animate-slide-up" style={{ animationDelay: '0.5s' }}>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                <div className="text-4xl font-bold text-purple-600 mb-2">{userCount > 0 ? userCount : '0'}</div>
                <div className="text-gray-600 font-medium">Active Swappers</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                <div className="text-4xl font-bold text-teal-600 mb-2">{itemCount > 0 ? itemCount : '0'}</div>
                <div className="text-gray-600 font-medium">Items Available</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                <div className="text-4xl font-bold text-purple-600 mb-2">Zero</div>
                <div className="text-gray-600 font-medium">Money Needed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
            How Swappify Works
          </h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
            Join our community-driven platform and start exchanging items sustainably
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Post Your Items</h3>
              <p className="text-gray-600 leading-relaxed">
                List items you no longer need. Add photos, descriptions, and categories to attract swappers.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Browse & Discover</h3>
              <p className="text-gray-600 leading-relaxed">
                Explore items from your community. Filter by category and find exactly what you need.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Make the Swap</h3>
              <p className="text-gray-600 leading-relaxed">
                Connect with other members and arrange your swap. No money, no hassle, just community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why SwapCircle Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-r from-purple-600 to-teal-600 rounded-3xl p-12 md:p-16 text-center shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Why Choose Swappify?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              Join a sustainable movement where your unused items find new homes, 
              and you discover treasures without spending a dime.
            </p>
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3 text-white font-semibold transition-all duration-200 hover:scale-[1.02]">
                ♻️ Sustainable
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3 text-white font-semibold transition-all duration-200 hover:scale-[1.02]">
                🤝 Community-Driven
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3 text-white font-semibold transition-all duration-200 hover:scale-[1.02]">
                💰 100% Free
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3 text-white font-semibold transition-all duration-200 hover:scale-[1.02]">
                🌍 Eco-Friendly
              </div>
            </div>
            {!currentUser && (
              <Link
                to="/login"
                className="inline-block bg-white text-purple-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transform transition-all duration-200 hover:scale-[1.02] shadow-lg"
              >
                Join Swappify Today
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Why SwapCoins Section - Only for logged in users */}
      {currentUser && (
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-10 md:p-12 text-center shadow-xl border border-purple-100">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-9 h-9 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent mb-4">
                Why SwapCoins?
              </h2>
              <p className="text-lg text-gray-700 mb-3 leading-relaxed max-w-2xl mx-auto">
                SwapCoins are <span className="font-semibold text-purple-600">earned by giving</span> and <span className="font-semibold text-teal-600">spent when requesting</span>.
              </p>
              <p className="text-lg text-gray-700 mb-3 leading-relaxed max-w-2xl mx-auto">
                They make every exchange <span className="font-semibold text-purple-600">fair</span> — no money needed.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
                Just <span className="font-semibold text-teal-600">trust</span>, <span className="font-semibold text-purple-600">community</span>, and <span className="font-semibold text-teal-600">sustainability</span>.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-white/50 backdrop-blur-sm py-8 border-t border-purple-100">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-gray-600">
            © 2024 Swappify. Building a sustainable community, one swap at a time.
          </p>
        </div>
      </footer>
    </div>
  );
}
