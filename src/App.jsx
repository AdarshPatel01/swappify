import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastProvider } from "./contexts/ToastContext";
import { AuthProvider } from "./contexts/AuthContext";
import { LocationProvider } from "./contexts/LocationContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddItem from "./pages/AddItem";
import MySwaps from "./pages/MySwaps";
import ChatPage from "./pages/ChatPage";
import Wallet from "./pages/Wallet";
import Profile from "./pages/Profile";
import ProfileDebug from "./pages/ProfileDebug";

export default function App() {
  return (
    <AuthProvider>
      <LocationProvider>
        <ToastProvider>
          <Router>
            <div className="min-h-screen">
              <Navbar />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                <Route path="/add" element={<ProtectedRoute><AddItem /></ProtectedRoute>} />
                <Route path="/myswaps" element={<ProtectedRoute><MySwaps /></ProtectedRoute>} />
                <Route path="/wallet" element={<ProtectedRoute><Wallet /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="/profile-debug" element={<ProtectedRoute><ProfileDebug /></ProtectedRoute>} />
                <Route path="/chat/:swapId" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
              </Routes>
            </div>
          </Router>
        </ToastProvider>
      </LocationProvider>
    </AuthProvider>
  );
}
