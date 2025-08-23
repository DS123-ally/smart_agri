import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="flex items-center justify-between p-4 text-white bg-green-700">
      <div className="text-xl font-bold">SmartAgri</div>
      <div className="flex items-center space-x-6">
        <Link to="/" className="hover:text-green-200 transition-colors">Home</Link>
        <Link to="/features" className="hover:text-green-200 transition-colors">Features</Link>
        <Link to="/dashboard" className="hover:text-green-200 transition-colors">Dashboard</Link>
        <Link to="/community" className="hover:text-green-200 transition-colors">Community</Link>
        <Link to="/contact" className="hover:text-green-200 transition-colors">Contact</Link>
        
        {/* User Menu */}
        <div className="flex items-center space-x-4">
          <span className="text-sm">Welcome, {user?.name}</span>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
