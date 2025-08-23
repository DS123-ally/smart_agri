import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Features from "./pages/Features";
import Dashboard from "./pages/Dashboard";
import Community from "./pages/Community";
import Contact from "./pages/Contact";
import CropRecommendation from "./pages/CropRecommendation";
import WaterCalculator from "./pages/WaterCalculator";
import ClimateAlerts from "./pages/ClimateAlerts";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500"></div>
            </div>
        );
    }
    
    if (!user) {
        return <Login />;
    }
    
    return children;
};

// Main App Component
const AppContent = () => {
    const { user } = useAuth();

    return (
        <div className="flex flex-col min-h-screen">
            {/* Navbar - only show if user is logged in */}
            {user && <Navbar />}

            {/* Main Content */}
            <main className="flex-grow">
                <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    
                    {/* Protected Routes */}
                    <Route path="/" element={
                        <ProtectedRoute>
                            <Home />
                        </ProtectedRoute>
                    } />
                    <Route path="/features" element={
                        <ProtectedRoute>
                            <Features />
                        </ProtectedRoute>
                    } />
                    <Route path="/dashboard" element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    } />
                    <Route path="/community" element={
                        <ProtectedRoute>
                            <Community />
                        </ProtectedRoute>
                    } />
                    <Route path="/contact" element={
                        <ProtectedRoute>
                            <Contact />
                        </ProtectedRoute>
                    } />

                    {/* ✅ Hidden Routes (not in Navbar) */}
                    <Route path="/crop-recommendation" element={
                        <ProtectedRoute>
                            <CropRecommendation />
                        </ProtectedRoute>
                    } />
                    <Route path="/water-calculator" element={
                        <ProtectedRoute>
                            <WaterCalculator />
                        </ProtectedRoute>
                    } />
                    <Route path="/climate-alerts" element={
                        <ProtectedRoute>
                            <ClimateAlerts />
                        </ProtectedRoute>
                    } />
                </Routes>
            </main>

            {/* Footer - only show if user is logged in */}
            {user && <Footer />}
        </div>
    );
};

// App Component with AuthProvider
export default function App() {
    return (
        <AuthProvider>
            <Router>
                <AppContent />
            </Router>
        </AuthProvider>
    );
}
