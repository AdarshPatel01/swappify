import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import BackgroundElements from "../components/BackgroundElements";
import { useToast } from "../contexts/ToastContext";

export default function ChatPage() {
  const { swapId } = useParams();
  const [swap, setSwap] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);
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
    const foundSwap = allSwaps.find((s) => s.id === swapId);

    if (!foundSwap) {
      navigate("/myswaps");
      return;
    }

    if (foundSwap.status !== "accepted") {
      addToast("This swap hasn't been accepted yet", "error");
      navigate("/myswaps");
      return;
    }

    setSwap(foundSwap);
    setMessages(foundSwap.messages || []);
  }, [swapId, navigate, addToast]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message = {
      senderId: currentUser.id,
      senderName: currentUser.name,
      text: newMessage.trim(),
      timestamp: new Date().toISOString(),
    };

    const allSwaps = JSON.parse(localStorage.getItem("swaps")) || [];
    const updatedSwaps = allSwaps.map((s) => {
      if (s.id === swapId) {
        return {
          ...s,
          messages: [...(s.messages || []), message],
        };
      }
      return s;
    });

    localStorage.setItem("swaps", JSON.stringify(updatedSwaps));
    setMessages([...messages, message]);
    setNewMessage("");
    addToast("Message sent", "success");
  };

  if (!swap || !currentUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-teal-50 to-purple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading chat...</p>
        </div>
      </div>
    );
  }

  const otherUser =
    swap.ownerId === currentUser.id
      ? { id: swap.requesterId, name: swap.requesterName }
      : { id: swap.ownerId, name: swap.ownerName };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-teal-50 to-purple-100 relative overflow-hidden flex flex-col">
      <BackgroundElements />

      <div className="relative z-10 bg-white/80 backdrop-blur-sm shadow-lg border-b border-purple-100">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/myswaps"
              className="text-gray-600 hover:text-gray-800 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div>
              <h2 className="text-xl font-bold text-gray-800">{otherUser.name}</h2>
              <p className="text-sm text-gray-600">
                {swap.offeredItem.name} ⇄ {swap.requestedItem.name}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">Active</span>
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-4xl w-full mx-auto px-6 py-6 overflow-hidden flex flex-col relative z-10">
        <div className="flex-1 overflow-y-auto mb-4 space-y-4">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <p className="text-gray-500">No messages yet. Start the conversation!</p>
              </div>
            </div>
          ) : (
            messages.map((message, idx) => {
              const isOwnMessage = message.senderId === currentUser.id;
              return (
                <div
                  key={idx}
                  className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                      isOwnMessage
                        ? "bg-gradient-to-r from-purple-600 to-teal-600 text-white rounded-br-none"
                        : "bg-white text-gray-800 rounded-bl-none shadow-md"
                    }`}
                  >
                    {!isOwnMessage && (
                      <p className="text-xs font-semibold mb-1 opacity-70">
                        {message.senderName}
                      </p>
                    )}
                    <p className="text-sm leading-relaxed">{message.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        isOwnMessage ? "text-white/70" : "text-gray-500"
                      }`}
                    >
                      {new Date(message.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        <form
          onSubmit={handleSendMessage}
          className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg p-4 border border-purple-100"
        >
          <div className="flex gap-3">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-200 outline-none"
            />
            <button
              type="submit"
              disabled={!newMessage.trim()}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 transform flex items-center gap-2 ${
                newMessage.trim()
                  ? "bg-gradient-to-r from-purple-600 to-teal-600 text-white hover:from-purple-700 hover:to-teal-700 hover:scale-105 shadow-lg hover:shadow-xl"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              <span>Send</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
