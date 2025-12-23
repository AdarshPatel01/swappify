import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import BackgroundElements from "../components/BackgroundElements";
import SwapModal from "../components/SwapModal";
import ItemMapModal from "../components/ItemMapModal";
import { useToast } from "../contexts/ToastContext";
import { useAuth } from "../contexts/AuthContext";
import { useLocation } from "../contexts/LocationContext";
import { getItemCoinValue } from "../utils/swapCoinConfig";

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [myItems, setMyItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("browse");
  const [swapModalOpen, setSwapModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedMapItem, setSelectedMapItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { addToast } = useToast();
  const { currentUser, userProfile } = useAuth();
  const { userLocation, getDistanceFromUser, requestLocation } = useLocation();

  // Load items once on mount
  useEffect(() => {
    if (!currentUser) {
      setIsLoading(true);
      return;
    }

    try {
      const allItems = JSON.parse(localStorage.getItem("items")) || [];
      setItems(allItems);
      
      const userId = currentUser.uid || currentUser.id;
      const userItems = allItems.filter(item => item.userId === userId);
      setMyItems(userItems);
      setIsLoading(false);
    } catch (error) {
      console.error('Error loading items:', error);
      setIsLoading(false);
    }
  }, [currentUser]);

  // Calculate filtered items (must be before early return to avoid hook issues)
  const filteredItems = items.filter((item) => {
    // Filter out current user's items
    const userId = currentUser?.uid || currentUser?.id;
    const notMyItem = !userId || item.userId !== userId;
    if (!notMyItem) return false;

    // Filter by category
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    if (!matchesCategory) return false;

    // Filter by search term (if search is empty, show all)
    if (search.trim() === "") {
      return true;
    }

    const searchLower = search.toLowerCase().trim();
    const matchesName = item.name && item.name.toLowerCase().includes(searchLower);
    const matchesDescription = item.description && item.description.toLowerCase().includes(searchLower);
    const matchesCategorySearch = item.category && item.category.toLowerCase().includes(searchLower);
    
    return matchesName || matchesDescription || matchesCategorySearch;
  });

  // Show loading spinner while waiting for auth (AFTER all hooks)
  if (isLoading || !currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-teal-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  const handleSwap = (item) => {
    setSelectedItem(item);
    setSwapModalOpen(true);
  };

  const handleConfirmSwap = (offeredItem) => {
    const swapRequest = {
      id: `swap_${Date.now()}`,
      requestedItem: selectedItem,
      offeredItem: offeredItem,
      requesterId: currentUser?.uid || currentUser?.id,
      requesterName: userProfile?.name || currentUser?.name,
      ownerId: selectedItem.userId,
      ownerName: selectedItem.userName,
      status: "pending",
      timestamp: new Date().toISOString(),
      messages: [],
    };

    const allSwaps = JSON.parse(localStorage.getItem("swaps")) || [];
    allSwaps.push(swapRequest);
    localStorage.setItem("swaps", JSON.stringify(allSwaps));

    addToast(`Swap request sent for "${selectedItem.name}"!`, "success");
  };

  const handleDeleteItem = (itemId) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      const allItems = JSON.parse(localStorage.getItem("items")) || [];
      const updatedItems = allItems.filter((_, index) => index !== itemId);
      localStorage.setItem("items", JSON.stringify(updatedItems));
      setItems(updatedItems);
      const userId = currentUser?.uid || currentUser?.id;
      const userItems = updatedItems.filter(item => item.userId === userId);
      setMyItems(userItems);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-teal-50 to-purple-100 relative overflow-hidden">
      <BackgroundElements />
      <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        {/* Welcome Header */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 mb-8 border border-purple-100 animate-slide-up">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent mb-2">
                Welcome back, {userProfile?.name || 'User'}! 👋
              </h1>
              <p className="text-gray-600">
                Discover amazing items from your community or manage your listings
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                to="/wallet"
                className="bg-gradient-to-br from-yellow-400 to-yellow-500 text-gray-900 px-5 py-3 rounded-xl font-bold hover:from-yellow-500 hover:to-yellow-600 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                </svg>
                <div className="text-left">
                  <p className="text-xs opacity-80">Balance</p>
                  <p className="text-lg font-bold">{userProfile?.swapCoinBalance || 0}</p>
                </div>
              </Link>
              <Link
                to="/add"
                className="bg-gradient-to-r from-purple-600 to-teal-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add New Item
              </Link>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <button
            onClick={() => setActiveTab("browse")}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
              activeTab === "browse"
                ? "bg-gradient-to-r from-purple-600 to-teal-600 text-white shadow-lg"
                : "bg-white text-gray-700 hover:bg-gray-50 shadow-md"
            }`}
          >
            Browse Items ({filteredItems.length})
          </button>
          <button
            onClick={() => setActiveTab("myItems")}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
              activeTab === "myItems"
                ? "bg-gradient-to-r from-purple-600 to-teal-600 text-white shadow-lg"
                : "bg-white text-gray-700 hover:bg-gray-50 shadow-md"
            }`}
          >
            My Items ({myItems.length})
          </button>
        </div>

        {/* Browse Items Tab */}
        {activeTab === "browse" && (
          <>
            {/* Info Banner */}
            {items.filter(item => {
              const userId = currentUser?.uid || currentUser?.id;
              return !userId || item.userId !== userId;
            }).length === 0 && items.length > 0 && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-start gap-3">
                <svg className="w-6 h-6 text-blue-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <h3 className="font-semibold text-blue-900 mb-1">Testing Mode</h3>
                  <p className="text-sm text-blue-700">
                    You're currently the only user with items. To test the search functionality, open{" "}
                    <a href="/debug-storage.html" target="_blank" className="underline font-semibold">debug-storage.html</a>
                    {" "}and click "Add Test Item" to create items from a different user.
                  </p>
                </div>
              </div>
            )}

            {/* Search and Filter Section - Redesigned */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 mb-8 border border-purple-100 animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-800 mb-2">🔍 Search & Filter Items</h2>
                <p className="text-sm text-gray-600">Find items by name, description, or category (excludes your own items)</p>
              </div>
              
              <div className="flex flex-col gap-4">
                {/* Search Bar with Button */}
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <svg
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search by name, description, or category..."
                      className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 outline-none bg-white"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          // Search happens automatically via state, but this provides feedback
                          e.target.blur();
                        }
                      }}
                    />
                    {search && (
                      <button
                        onClick={() => setSearch("")}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                        title="Clear search"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                  <button
                    onClick={() => {
                      // Force re-render to show search is working
                      const temp = search;
                      setSearch("");
                      setTimeout(() => setSearch(temp), 0);
                    }}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-teal-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2 whitespace-nowrap"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Search
                  </button>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-semibold text-gray-700">Category:</span>
                  {["All", "Clothes", "Electronics", "Books", "Home Goods", "Skill", "Other"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                        selectedCategory === cat
                          ? "bg-gradient-to-r from-purple-600 to-teal-600 text-white shadow-md"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Active Filters Display */}
                {(search || selectedCategory !== "All") && (
                  <div className="flex items-center gap-2 pt-2 border-t border-gray-200">
                    <span className="text-sm font-semibold text-gray-700">Active filters:</span>
                    {search && (
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm flex items-center gap-1">
                        Search: "{search}"
                        <button onClick={() => setSearch("")} className="hover:text-purple-900">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </span>
                    )}
                    {selectedCategory !== "All" && (
                      <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm flex items-center gap-1">
                        Category: {selectedCategory}
                        <button onClick={() => setSelectedCategory("All")} className="hover:text-teal-900">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </span>
                    )}
                    <button
                      onClick={() => {
                        setSearch("");
                        setSelectedCategory("All");
                      }}
                      className="ml-auto text-sm text-gray-600 hover:text-gray-800 underline"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Results Count */}
            <div className="mb-4 text-sm text-gray-600">
              Showing <span className="font-bold text-purple-600">{filteredItems.length}</span> item{filteredItems.length !== 1 ? 's' : ''}
              {search && ` matching "${search}"`}
              {selectedCategory !== "All" && ` in ${selectedCategory}`}
            </div>

            {/* Items Grid */}
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1 border border-purple-100"
                  >
                    {(item.images && item.images.length > 0) || item.image ? (
                      <div className="relative h-48 w-full">
                        <img
                          src={item.images && item.images.length > 0 ? item.images[0] : item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                        {item.images && item.images.length > 1 && (
                          <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full">
                            +{item.images.length - 1} more
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="h-48 bg-gradient-to-br from-purple-100 to-teal-100 flex items-center justify-center">
                        <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                        <span className="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-semibold rounded-full">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
                      
                      {/* Location Display */}
                      {item.location && (
                        <div className="mb-3 space-y-1">
                          <div className="flex items-center gap-1.5 text-sm text-gray-600">
                            <svg className="w-4 h-4 text-purple-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                            </svg>
                            <span className="truncate">{item.location.address || 'Location available'}</span>
                          </div>
                          
                          {userLocation && (
                            <div className="flex items-center gap-1.5 text-sm text-teal-600 font-medium">
                              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                              </svg>
                              <span>{getDistanceFromUser(item.location)} km away</span>
                            </div>
                          )}
                          
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedMapItem(item);
                            }}
                            className="text-xs text-purple-600 hover:text-purple-700 font-medium flex items-center gap-1 transition-colors"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                            </svg>
                            View on Map
                          </button>
                        </div>
                      )}
                      
                      <div className="flex items-center gap-2 mb-4 bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-2">
                        <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                        </svg>
                        <div className="flex-1">
                          <p className="text-xs text-gray-600">Cost to request</p>
                          <p className="text-sm font-bold text-yellow-700">{getItemCoinValue(item.category)} SwapCoins</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleSwap(item)}
                        className="w-full bg-gradient-to-r from-purple-600 to-teal-600 text-white px-4 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-teal-700 transform transition-all duration-200 hover:scale-[1.02] shadow-md hover:shadow-lg"
                      >
                        Request Swap
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-12 text-center border border-purple-100">
                <svg className="w-20 h-20 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">No items found</h3>
                <p className="text-gray-500 mb-4">
                  {items.length === 0 
                    ? "No items have been added to the community yet."
                    : items.filter(item => {
                      const userId = currentUser?.uid || currentUser?.id;
                      return !userId || item.userId !== userId;
                    }).length === 0
                    ? "All items in the system are yours. Other users' items will appear here."
                    : search || selectedCategory !== "All"
                    ? "Try adjusting your search or filters"
                    : "No items available from other users"}
                </p>
                <div className="text-sm text-gray-400 mt-4">
                  <p>Total items in system: {items.length}</p>
                  <p>Your items: {myItems.length}</p>
                  <p>Items from others: {items.filter(item => {
                    const userId = currentUser?.uid || currentUser?.id;
                    return !userId || item.userId !== userId;
                  }).length}</p>
                </div>
              </div>
            )}
          </>
        )}

        {/* My Items Tab */}
        {activeTab === "myItems" && (
          <>
            {myItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {myItems.map((item, idx) => {
                  const actualIndex = items.findIndex(i => i === item);
                  return (
                    <div
                      key={idx}
                      className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1 border border-purple-100"
                    >
                      {(item.images && item.images.length > 0) || item.image ? (
                        <div className="relative h-48 w-full">
                          <img
                            src={item.images && item.images.length > 0 ? item.images[0] : item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                          {item.images && item.images.length > 1 && (
                            <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full">
                              +{item.images.length - 1} more
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="h-48 bg-gradient-to-br from-purple-100 to-teal-100 flex items-center justify-center">
                          <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                      <div className="p-5">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                          <span className="px-3 py-1 bg-teal-100 text-teal-600 text-xs font-semibold rounded-full">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
                        
                        {/* Location Display for My Items */}
                        {item.location && (
                          <div className="mb-3 space-y-1">
                            <div className="flex items-center gap-1.5 text-sm text-gray-600">
                              <svg className="w-4 h-4 text-teal-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                              </svg>
                              <span className="truncate">{item.location.address || 'Location available'}</span>
                            </div>
                            
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedMapItem(item);
                              }}
                              className="text-xs text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1 transition-colors"
                            >
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                              </svg>
                              View on Map
                            </button>
                          </div>
                        )}
                        
                        <button
                          onClick={() => handleDeleteItem(actualIndex)}
                          className="w-full bg-red-500 text-white px-4 py-3 rounded-xl font-semibold hover:bg-red-600 transform transition-all duration-200 hover:scale-[1.02] shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Delete Item
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-12 text-center border border-purple-100">
                <svg className="w-20 h-20 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">No items yet</h3>
                <p className="text-gray-500 mb-6">Start by posting your first item!</p>
                <Link
                  to="/add"
                  className="inline-block bg-gradient-to-r from-purple-600 to-teal-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  Add Your First Item
                </Link>
              </div>
            )}
          </>
        )}
      </div>

      <SwapModal
        isOpen={swapModalOpen}
        onClose={() => setSwapModalOpen(false)}
        onConfirm={handleConfirmSwap}
        item={selectedItem}
        userProfile={userProfile}
        userItems={myItems}
      />
      
      <ItemMapModal
        isOpen={!!selectedMapItem}
        onClose={() => setSelectedMapItem(null)}
        item={selectedMapItem}
      />
    </div>
  );
}
