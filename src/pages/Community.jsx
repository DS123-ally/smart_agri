export default function Community() {
    return (
      <section className="py-12 px-6">
        <h3 className="text-2xl font-bold text-center mb-6">🤝 Farmer Community Hub</h3>
        <p className="text-center mb-8">Ask questions, share tips, and learn from fellow farmers.</p>
  
        {/* Example discussion board UI */}
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="p-4 bg-white shadow rounded-lg">
            <h4 className="font-semibold">How to save water in rice farming?</h4>
            <p className="text-sm text-gray-600">Farmer A • 3 replies</p>
          </div>
          <div className="p-4 bg-white shadow rounded-lg">
            <h4 className="font-semibold">Best climate-resilient crops for 2025?</h4>
            <p className="text-sm text-gray-600">Farmer B • 5 replies</p>
          </div>
        </div>
  
        <button className="mt-6 px-6 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700">
          + Ask a Question
        </button>
      </section>
    );
  }
  