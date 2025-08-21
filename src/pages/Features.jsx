import { Link } from "react-router-dom";
import Card from "../components/Card";

export default function Features() {
  return (
    <section className="py-12 px-6">
      <h3 className="text-2xl font-bold text-center mb-8">🌟 Features</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <Link to="/crop-recommendation">
          <Card
            title="🌾 Crop Recommendation"
            description="Enter soil, location & water availability → get best crop suggestions."
            icon="🌱"
          />
        </Link>

        <Link to="/water-calculator">
          <Card
            title="💧 Water Usage Calculator"
            description="Know optimal irrigation needs for your crops."
            icon="💧"
          />
        </Link>

        <Link to="/climate-alerts">
          <Card
            title="⚠ Climate Alerts"
            description="Get notified of drought, frost, or heatwaves in real-time."
            icon="🌤"
          />
        </Link>

      </div>
    </section>
  );
}
