export default function Button({ text, onClick }) {
    return (
      <button
        onClick={onClick}
        className="px-6 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
      >
        {text}
      </button>
    );
  }
  