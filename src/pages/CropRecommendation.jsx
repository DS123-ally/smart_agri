import React, { useState } from "react";

export default function CropRecommendation() {
  const [soil, setSoil] = useState("");
  const [location, setLocation] = useState("");
  const [water, setWater] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ soil, location, water });
    alert(`🚜 Best crop recommendation will be based on:
    Soil: ${soil}, Location: ${location}, Water: ${water}`);
  };

  return (
    <div className="max-w-xl p-6 mx-auto">
      <h1 className="mb-4 text-2xl font-bold text-center">
        🌱 Crop Recommendation System
      </h1>
      <p className="mb-6 text-center text-gray-600">
        Enter soil type, location, and water availability to get AI-driven crop suggestions.
      </p>

      <form
        onSubmit={handleSubmit}
        className="max-w-md p-6 mx-auto bg-white rounded-lg shadow-lg"
      >
        <label className="block mb-2 font-medium">Soil Type</label>
        <input
          type="text"
          value={soil}
          onChange={(e) => setSoil(e.target.value)}
          placeholder="e.g., Clay, Sandy"
          className="w-full p-2 mb-4 border rounded"
        />

        <label className="block mb-2 font-medium">Location</label>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Enter your city or region"
          className="w-full p-2 mb-4 border rounded"
        />

        <label className="block mb-2 font-medium">
          Water Availability (litres/day)
        </label>
        <input
          type="number"
          value={water}
          onChange={(e) => setWater(e.target.value)}
          className="w-full p-2 mb-4 border rounded"
        />

        <button className="w-full px-4 py-2 text-white bg-green-600 rounded">
          Get Recommendation
        </button>
      </form>
    </div>
  );
}
