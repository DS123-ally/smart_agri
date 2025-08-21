export default function Contact() {
    return (
      <section className="py-12 px-6 text-center">
        <h3 className="text-2xl font-bold mb-6">📩 Contact Us</h3>
        <p className="mb-6">We’d love to hear from you. Fill the form below:</p>
  
        <form className="max-w-md mx-auto bg-white shadow p-6 rounded-lg">
          <input type="text" placeholder="Your Name" className="w-full p-2 border mb-3 rounded" />
          <input type="email" placeholder="Your Email" className="w-full p-2 border mb-3 rounded" />
          <textarea placeholder="Message" className="w-full p-2 border mb-3 rounded"></textarea>
          <button className="mt-3 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
            Send
          </button>
        </form>
      </section>
    );
  }
  