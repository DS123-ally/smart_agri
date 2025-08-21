import { useState, useEffect } from "react";

// Move sampleAlerts outside the component to avoid useEffect dependency issues
const sampleAlerts = [
  {
    id: 1,
    type: "Drought Warning",
    description: "Low rainfall expected in the next 10 days.",
    severity: "High",
    date: "2025-08-17",
  },
  {
    id: 2,
    type: "Frost Alert",
    description: "Night temperatures may drop below 5°C.",
    severity: "Medium",
    date: "2025-08-19",
  },
  {
    id: 3,
    type: "Heatwave",
    description: "Temperatures above 40°C expected for 3 days.",
    severity: "High",
    date: "2025-08-20",
  },
];

export default function ClimateAlerts() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    // Simulate fetching data from API
    const timer = setTimeout(() => {
      setAlerts(sampleAlerts);
    }, 1000);

    // Cleanup the timer
    return () => clearTimeout(timer);
  }, []); // ✅ Empty dependency array is fine now

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">⚠ Climate Risk Alerts</h2>

      {alerts.length === 0 ? (
        <p className="text-gray-500">Fetching latest alerts...</p>
      ) : (
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded shadow border-l-4 ${
                alert.severity === "High"
                  ? "bg-red-100 border-red-600"
                  : "bg-yellow-100 border-yellow-600"
              }`}
            >
              <h3 className="text-lg font-semibold">{alert.type}</h3>
              <p>{alert.description}</p>
              <p className="text-sm text-gray-600">
                Severity: <b>{alert.severity}</b> | Date: {alert.date}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
