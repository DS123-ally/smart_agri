import { useState } from "react";

export default function WaterCalculator() {
  const [crop, setCrop] = useState("");
  const [area, setArea] = useState("");
  const [waterNeed, setWaterNeed] = useState(null);

  // Example water requirement per hectare (liters/day)
  const cropWaterNeeds = {
    wheat: 5000,
    rice: 8000,
    maize: 6000,
    sugarcane: 12000,
    cotton: 7000,
  };

  const calculateWater = (e) => {
    e.preventDefault();

    if (!crop || !area) {
      alert("Please enter crop type and area.");
      return;
    }

    const waterPerHectare = cropWaterNeeds[crop.toLowerCase()];
    if (!waterPerHectare) {
      alert("Crop not in database. Try wheat, rice, maize, sugarcane, cotton.");
      return;
    }

    const totalWater = waterPerHectare * parseFloat(area);
    setWaterNeed(totalWater);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">💧 Water Usage Calculator</h2>
      <form onSubmit={calculateWater} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Crop Type</label>
          <input
            type="text"
            value={crop}
            onChange={(e) => setCrop(e.target.value)}
            placeholder="e.g., wheat, rice"
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Area (hectares)</label>
          <input
            type="number"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="Enter area"
            className="w-full p-2 border rounded"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Calculate
        </button>
      </form>

      {waterNeed !== null && (
        <div className="mt-6 p-4 bg-green-100 rounded">
          <h3 className="text-xl font-semibold">Result:</h3>
          <p>
            For <b>{crop}</b> on <b>{area} hectares</b>, you need approximately{" "}
            <b>{waterNeed.toLocaleString()} liters/day</b>.
          </p>
        </div>
      )}
    </div>
  );
}
