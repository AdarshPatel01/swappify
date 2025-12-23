import { useEffect, useState } from "react";
import { getItemCoinValue } from "../utils/swapCoinConfig";
import { useToast } from "../contexts/ToastContext";

export default function SwapModal({ isOpen, onClose, onConfirm, item, userProfile, userItems }) {
  const { addToast } = useToast();
  const [selectedOfferedItem, setSelectedOfferedItem] = useState(null);
  const [showItemSelector, setShowItemSelector] = useState(false);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
      setSelectedOfferedItem(null);
      setShowItemSelector(false);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const handleConfirm = () => {
    if (!selectedOfferedItem) {
      addToast("Please select an item to offer in exchange", "error");
      return;
    }
    
    const itemCost = getItemCoinValue(item?.category);
    const userBalance = userProfile?.swapCoinBalance || 0;
    
    if (userBalance < itemCost) {
      addToast(`Not enough SwapCoins! You need ${itemCost} but have ${userBalance}`, "error");
      return;
    }
    
    onConfirm(selectedOfferedItem);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      
      <div
        className="relative bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl max-w-md w-full p-8 animate-scale-in border border-purple-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Request Swap</h2>
          <p className="text-sm text-gray-600">Select an item to offer in exchange</p>
        </div>

        <div className="mb-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">They're offering:</h3>
          <div className="bg-gradient-to-br from-purple-50 to-teal-50 rounded-xl p-3 border border-purple-200">
            <div className="flex items-center gap-3">
              {item?.images && item.images.length > 0 ? (
                <img src={item.images[0]} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
              ) : (
                <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
              <div className="flex-1">
                <p className="font-bold text-gray-800">{item?.name}</p>
                <p className="text-xs text-gray-600">{item?.category}</p>
                <div className="flex items-center gap-1 mt-1">
                  <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs font-bold text-yellow-600">{getItemCoinValue(item?.category)} SwapCoins</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mb-4 bg-yellow-50 border border-yellow-200 rounded-xl p-3">
          <p className="text-sm text-yellow-800 flex items-center gap-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span><strong>Cost:</strong> {getItemCoinValue(item?.category)} SwapCoins | <strong>Your Balance:</strong> {userProfile?.swapCoinBalance || 0} SwapCoins</span>
          </p>
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Select your item to offer:</h3>
          {!showItemSelector ? (
            <button
              onClick={() => setShowItemSelector(true)}
              className="w-full p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-purple-400 hover:bg-purple-50 transition-all duration-200 text-gray-600 hover:text-purple-600 font-medium"
            >
              {selectedOfferedItem ? (
                <div className="flex items-center gap-3">
                  {selectedOfferedItem.images && selectedOfferedItem.images.length > 0 ? (
                    <img src={selectedOfferedItem.images[0]} alt={selectedOfferedItem.name} className="w-12 h-12 object-cover rounded-lg" />
                  ) : (
                    <div className="w-12 h-12 bg-gray-200 rounded-lg" />
                  )}
                  <div className="flex-1 text-left">
                    <p className="font-bold text-gray-800">{selectedOfferedItem.name}</p>
                    <p className="text-xs text-gray-600">{selectedOfferedItem.category}</p>
                  </div>
                  <span className="text-purple-600">Change</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Choose an item from your collection
                </div>
              )}
            </button>
          ) : (
            <div className="max-h-64 overflow-y-auto space-y-2 border border-gray-200 rounded-xl p-2">
              {userItems && userItems.length > 0 ? (
                userItems.map((userItem, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedOfferedItem(userItem);
                      setShowItemSelector(false);
                    }}
                    className="w-full p-3 bg-white hover:bg-purple-50 rounded-lg border border-gray-200 hover:border-purple-300 transition-all duration-200 flex items-center gap-3 text-left"
                  >
                    {userItem.images && userItem.images.length > 0 ? (
                      <img src={userItem.images[0]} alt={userItem.name} className="w-12 h-12 object-cover rounded-lg" />
                    ) : (
                      <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{userItem.name}</p>
                      <p className="text-xs text-gray-600">{userItem.category}</p>
                    </div>
                  </button>
                ))
              ) : (
                <p className="text-center text-gray-500 py-4">You don't have any items to offer yet.</p>
              )}
            </div>
          )}
        </div>

        {selectedOfferedItem && (
          <div className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-teal-50 rounded-xl border border-purple-200">
            <p className="text-sm text-center text-gray-700">
              You are offering <span className="font-bold text-purple-600">{selectedOfferedItem.name}</span> in exchange for <span className="font-bold text-teal-600">{item?.name}</span>
            </p>
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-200 transform hover:scale-105"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={!selectedOfferedItem}
            className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all duration-200 transform shadow-lg ${
              selectedOfferedItem
                ? "bg-gradient-to-r from-purple-600 to-teal-600 text-white hover:from-purple-700 hover:to-teal-700 hover:scale-105 hover:shadow-xl"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            Send Swap Request
          </button>
        </div>
      </div>
    </div>
  );
}
