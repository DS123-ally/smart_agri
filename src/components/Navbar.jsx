import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-4 text-white bg-green-700">
      <div className="text-xl font-bold">SmartAgri</div>
      <div className="flex space-x-6">
        <Link to="/">Home</Link>
        <Link to="/features">Features</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/community">Community</Link>
        <Link to="/contact">Contact</Link>
        {}
      </div>
    </nav>
  );
}
