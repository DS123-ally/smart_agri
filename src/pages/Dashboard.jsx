import React, { useState, useEffect } from "react";
import Posts from "../components/Posts";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polygon,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

// Component to recenter map dynamically
function ChangeMapView({ coords }) {
  const map = useMap();
  useEffect(() => {
    if (coords) {
      map.setView(coords, 13);
    }
  }, [coords, map]);
  return null;
}

export default function Dashboard() {
  const [badges, setBadges] = useState([]);
  const [city, setCity] = useState("");
  const [coords, setCoords] = useState([28.6139, 77.209]); // Default Delhi

  // Dummy API-based conditions (simulate water, fertilizer, solar data)
  const farmStats = {
    waterUsed: 80, // liters (low is good)
    fertilizersUsed: 0, // count (zero = organic)
    solarPower: true,
  };

  // Sample data for BarChart
  const usageData = [
    { name: "Water", used: farmStats.waterUsed, threshold: 100 },
    { name: "Fertilizers", used: farmStats.fertilizersUsed, threshold: 5 },
  ];

  // Sample data for LineChart (Weekly water usage)
  const waterTrend = [
    { day: "Mon", usage: 70 },
    { day: "Tue", usage: 85 },
    { day: "Wed", usage: 60 },
    { day: "Thu", usage: 95 },
    { day: "Fri", usage: 50 },
    { day: "Sat", usage: 40 },
    { day: "Sun", usage: 75 },
  ];

  useEffect(() => {
    const unlocked = [];

    if (farmStats.waterUsed < 100) {
      unlocked.push({
        id: 1,
        name: "💧 Water Saver",
        desc: "Used less than 100L water this week",
      });
    }

    if (farmStats.fertilizersUsed === 0) {
      unlocked.push({
        id: 2,
        name: "🌱 Organic Farmer",
        desc: "No chemical fertilizers used",
      });
    }

    if (farmStats.solarPower) {
      unlocked.push({
        id: 3,
        name: "☀️ Solar Powered",
        desc: "Using solar irrigation system",
      });
    }

    setBadges(unlocked);
  }, [farmStats.fertilizersUsed, farmStats.waterUsed, farmStats.solarPower]);

  // Example soil zones (dummy data for map)
  const zones = [
    {
      id: 1,
      name: "High Moisture Zone",
      color: "blue",
      coordinates: [
        [28.6139, 77.209],
        [28.6145, 77.210],
        [28.615, 77.208],
      ],
    },
    {
      id: 2,
      name: "Low Moisture Zone",
      color: "red",
      coordinates: [
        [28.617, 77.212],
        [28.618, 77.2135],
        [28.619, 77.211],
      ],
    },
  ];

  const farm = {
    name: "My Farm",
    position: coords,
  };

  // Handle search city
  const handleSearch = async () => {
    if (!city) return;
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${city}`
      );
      const data = await response.json();
      if (data.length > 0) {
        setCoords([parseFloat(data[0].lat), parseFloat(data[0].lon)]);
      } else {
        alert("City not found. Try another.");
      }
    } catch (error) {
      console.error("Error fetching location:", error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-4">📊 Farmer Dashboard</h1>
      <p className="text-center text-gray-600 mb-6">
        Here you’ll see farm data, crop health, soil moisture, and weather trends.
      </p>

      {/* Search City Input */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name..."
          className="border p-2 rounded-l-lg w-1/3"
        />
        <button
          onClick={handleSearch}
          className="bg-green-600 text-white px-4 rounded-r-lg hover:bg-green-700"
        >
          Search
        </button>
      </div>

      {/* Farm Map Dashboard */}
      <div className="h-[400px] w-full mb-8 rounded-xl overflow-hidden shadow-lg">
        <MapContainer
          center={farm.position}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
        >
          <ChangeMapView coords={coords} />
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          />

          <Marker position={farm.position}>
            <Popup>{farm.name}</Popup>
          </Marker>

          {zones.map((zone) => (
            <Polygon
              key={zone.id}
              positions={zone.coordinates}
              pathOptions={{ color: zone.color }}
            >
              <Popup>{zone.name}</Popup>
            </Polygon>
          ))}
        </MapContainer>
      </div>

      {/* Bar Chart: Usage vs Threshold */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">📉 Usage vs Thresholds</h2>
        <div className="w-full h-80 bg-white shadow-md rounded-xl p-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="used" fill="#3b82f6" name="Used" />
              <Bar dataKey="threshold" fill="#f97316" name="Threshold" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Line Chart: Weekly Water Usage */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">🌊 Weekly Water Usage Trend</h2>
        <div className="w-full h-80 bg-white shadow-md rounded-xl p-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={waterTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="usage"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* API Data Section */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">🌾 Farm Data Feed</h2>
        <Posts />
      </div>

      {/* Gamification Badges */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">🏆 Your Achievements</h2>
        {badges.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {badges.map((badge) => (
              <div
                key={badge.id}
                className="p-4 rounded-xl shadow-md bg-green-50 border hover:shadow-lg transition"
              >
                <h3 className="text-xl font-bold">{badge.name}</h3>
                <p className="text-gray-600">{badge.desc}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No badges earned yet. Keep farming 🌱</p>
        )}
      </div>
    </div>
  );
}
