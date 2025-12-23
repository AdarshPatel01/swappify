import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import BackgroundElements from "../components/BackgroundElements";
import { useToast } from "../contexts/ToastContext";
import { getItemCoinValue, updateUserBalance, addTransaction } from "../utils/swapCoinConfig";

export default function MySwaps() {
  const [swaps, setSwaps] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState("received");
  const navigate = useNavigate();
  const { addToast } = useToast();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    const currentUserData = JSON.parse(localStorage.getItem("swapCircleCurrentUser") || "{}");
    setCurrentUser(currentUserData);

    const allSwaps = JSON.parse(localStorage.getItem("swaps")) || [];
    setSwaps(allSwaps);
  }, [navigate]);

  const handleAcceptSwap = (swapId) => {
    const allSwaps = JSON.parse(localStorage.getItem("swaps")) || [];
    const swap = allSwaps.find((s) => s.id === swapId);
    
    if (!swap) return;
    
    const requestedItemValue = getItemCoinValue(swap.requestedItem.category);
    const offeredItemValue = getItemCoinValue(swap.offeredItem.category);
    
    updateUserBalance(swap.requesterId, -requestedItemValue);
    addTransaction(swap.requesterId, "spend", requestedItemValue, swap.requestedItem.name, swap.requestedItem.id);
    
    updateUserBalance(swap.ownerId, requestedItemValue);
    addTransaction(swap.ownerId, "earn", requestedItemValue, swap.requestedItem.name, swap.requestedItem.id);
    
    updateUserBalance(swap.requesterId, offeredItemValue);
    addTransaction(swap.requesterId, "earn", offeredItemValue, swap.offeredItem.name, swap.offeredItem.id);
    
    updateUserBalance(swap.ownerId, -offeredItemValue);
    addTransaction(swap.ownerId, "spend", offeredItemValue, swap.offeredItem.name, swap.offeredItem.id);
    
    const updatedSwaps = allSwaps.map((s) =>
      s.id === swapId ? { ...s, status: "accepted" } : s
    );
    localStorage.setItem("swaps", JSON.stringify(updatedSwaps));
    setSwaps(updatedSwaps);
    
    const updatedCurrentUser = JSON.parse(localStorage.getItem("swapCircleCurrentUser") || "{}");
    setCurrentUser(updatedCurrentUser);
    
    addToast("Swap accepted! Chat has been opened.", "success");
  };

  const handleDeclineSwap = (swapId) => {
    const allSwaps = JSON.parse(localStorage.getItem("swaps")) || [];
    const updatedSwaps = allSwaps.map((swap) =>
      swap.id === swapId ? { ...swap, status: "declined" } : swap
    );
    localStorage.setItem("swaps", JSON.stringify(updatedSwaps));
    setSwaps(updatedSwaps);
    addToast("Swap request declined", "info");
  };

  const receivedSwaps = swaps.filter((swap) => swap.ownerId === currentUser?.id);
  const sentSwaps = swaps.filter((swap) => swap.requesterId === currentUser?.id);

  const pendingReceived = receivedSwaps.filter((swap) => swap.status === "pending");
  const acceptedSwaps = swaps.filter(
    (swap) =>
      swap.status === "accepted" &&
      (swap.ownerId === currentUser?.id || swap.requesterId === currentUser?.id)
  );

  const SwapCard = ({ swap, type }) => {
    const isReceived = type === "received";
    const isPending = swap.status === "pending";
    const isAccepted = swap.status === "accepted";
    const isDeclined = swap.status === "declined";

    return (
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-purple-100 transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
        <div className="flex items-center justify-between mb-4">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              isPending
                ? "bg-yellow-100 text-yellow-700"
                : isAccepted
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {swap.status.charAt(0).toUpperCase() + swap.status.slice(1)}
          </span>
          <span className="text-xs text-gray-500">
            {new Date(swap.timestamp).toLocaleDateString()}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs text-gray-600 mb-2">
              {isReceived ? "They're offering:" : "You're offering:"}
            </p>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-3">
              {swap.offeredItem.images && swap.offeredItem.images.length > 0 ? (
                <img
                  src={swap.offeredItem.images[0]}
                  alt={swap.offeredItem.name}
                  className="w-full h-24 object-cover rounded-lg mb-2"
                />
              ) : (
                <div className="w-full h-24 bg-gray-200 rounded-lg mb-2 flex items-center justify-center">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
              <p className="font-bold text-sm text-gray-800">{swap.offeredItem.name}</p>
              <p className="text-xs text-gray-600">{swap.offeredItem.category}</p>
              <div className="flex items-center gap-1 mt-2">
                <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                </svg>
                <span className="text-xs font-bold text-yellow-600">{getItemCoinValue(swap.offeredItem.category)}</span>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs text-gray-600 mb-2">
              {isReceived ? "For your:" : "For their:"}
            </p>
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl p-3">
              {swap.requestedItem.images && swap.requestedItem.images.length > 0 ? (
                <img
                  src={swap.requestedItem.images[0]}
                  alt={swap.requestedItem.name}
                  className="w-full h-24 object-cover rounded-lg mb-2"
                />
              ) : (
                <div className="w-full h-24 bg-gray-200 rounded-lg mb-2 flex items-center justify-center">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
              <p className="font-bold text-sm text-gray-800">{swap.requestedItem.name}</p>
              <p className="text-xs text-gray-600">{swap.requestedItem.category}</p>
              <div className="flex items-center gap-1 mt-2">
                <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                </svg>
                <span className="text-xs font-bold text-yellow-600">{getItemCoinValue(swap.requestedItem.category)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <p className="text-sm text-gray-600">
            {isReceived ? `From: ${swap.requesterName}` : `To: ${swap.ownerName}`}
          </p>
        </div>

        {isReceived && isPending && (
          <div className="flex gap-2">
            <button
              onClick={() => handleAcceptSwap(swap.id)}
              className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-200 transform hover:scale-[1.02]"
            >
              Accept
            </button>
            <button
              onClick={() => handleDeclineSwap(swap.id)}
              className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-semibold hover:bg-gray-300 transition-all duration-200 transform hover:scale-[1.02]"
            >
              Decline
            </button>
          </div>
        )}

        {isAccepted && (
          <Link
            to={`/chat/${swap.id}`}
            className="block w-full bg-gradient-to-r from-purple-600 to-teal-600 text-white px-4 py-2 rounded-xl font-semibold hover:from-purple-700 hover:to-teal-700 transition-all duration-200 transform hover:scale-[1.02] text-center"
          >
            Open Chat
          </Link>
        )}

        {!isReceived && isPending && (
          <div className="text-center text-sm text-gray-500 italic">Waiting for response...</div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-teal-50 to-purple-100 relative overflow-hidden">
      <BackgroundElements />
      <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 mb-8 border border-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent mb-2">
                My Swaps
              </h1>
              <p className="text-gray-600">Manage your swap requests and conversations</p>
            </div>
            <Link
              to="/dashboard"
              className="bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-200 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Dashboard
            </Link>
          </div>
        </div>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab("received")}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
              activeTab === "received"
                ? "bg-gradient-to-r from-purple-600 to-teal-600 text-white shadow-lg"
                : "bg-white text-gray-700 hover:bg-gray-50 shadow-md"
            }`}
          >
            Requests Received ({pendingReceived.length})
          </button>
          <button
            onClick={() => setActiveTab("sent")}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
              activeTab === "sent"
                ? "bg-gradient-to-r from-purple-600 to-teal-600 text-white shadow-lg"
                : "bg-white text-gray-700 hover:bg-gray-50 shadow-md"
            }`}
          >
            Requests Sent ({sentSwaps.filter((s) => s.status === "pending").length})
          </button>
          <button
            onClick={() => setActiveTab("accepted")}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
              activeTab === "accepted"
                ? "bg-gradient-to-r from-purple-600 to-teal-600 text-white shadow-lg"
                : "bg-white text-gray-700 hover:bg-gray-50 shadow-md"
            }`}
          >
            Completed Swaps ({acceptedSwaps.length})
          </button>
        </div>

        {activeTab === "received" && (
          <div>
            {pendingReceived.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pendingReceived.map((swap) => (
                  <SwapCard key={swap.id} swap={swap} type="received" />
                ))}
              </div>
            ) : (
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-12 text-center border border-purple-100">
                <svg className="w-20 h-20 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">No pending requests</h3>
                <p className="text-gray-500">You don't have any swap requests at the moment</p>
              </div>
            )}
          </div>
        )}

        {activeTab === "sent" && (
          <div>
            {sentSwaps.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sentSwaps.map((swap) => (
                  <SwapCard key={swap.id} swap={swap} type="sent" />
                ))}
              </div>
            ) : (
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-12 text-center border border-purple-100">
                <svg className="w-20 h-20 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">No sent requests</h3>
                <p className="text-gray-500">You haven't sent any swap requests yet</p>
              </div>
            )}
          </div>
        )}

        {activeTab === "accepted" && (
          <div>
            {acceptedSwaps.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {acceptedSwaps.map((swap) => (
                  <SwapCard
                    key={swap.id}
                    swap={swap}
                    type={swap.ownerId === currentUser?.id ? "received" : "sent"}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-12 text-center border border-purple-100">
                <svg className="w-20 h-20 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">No completed swaps</h3>
                <p className="text-gray-500">Your accepted swaps will appear here</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
