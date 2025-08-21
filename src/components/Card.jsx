export default function Card({ title, description, icon }) {
    return (
      <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
        <div className="text-3xl mb-3">{icon}</div>
        <h4 className="font-bold text-lg mb-2">{title}</h4>
        <p>{description}</p>
      </div>
    );
  }
<Card 
  title="🌾 Crop Recommendation"
  description="Enter soil, location & water availability → get best crop suggestions."
  icon="🌱"
/>
  