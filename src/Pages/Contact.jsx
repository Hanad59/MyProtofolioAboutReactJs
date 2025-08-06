function Contact () {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-800 to-black text-white p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Foomka fariinta */}
        <div>
          <h2 className="text-3xl font-bold mb-4">Send Message</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" className="p-3 rounded bg-gray-800 text-white w-full" />
              <input type="text" placeholder="Last Name" className="p-3 rounded bg-gray-800 text-white w-full" />
            </div>
            <input type="email" placeholder="Email" className="p-3 rounded bg-gray-800 text-white w-full" />
            <input type="text" placeholder="Subject" className="p-3 rounded bg-gray-800 text-white w-full" />
            <textarea placeholder="Tell me about your project..." rows="4" className="p-3 rounded bg-gray-800 text-white w-full"></textarea>
            <button type="submit" className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded font-semibold">
              Send
            </button>
          </form>
        </div>

        {/* Xogta xiriirka */}
        <div>
          <h2 className="text-3xl font-bold mb-4">Contact Information</h2>
          <div className="space-y-4">
            <div className="bg-gray-800 p-4 rounded">
              <p className="text-purple-400">Email</p>
              <p>mohamedmuktar986@gmail.com</p>
            </div>
            <div className="bg-gray-800 p-4 rounded">
              <p className="text-purple-400">Phone</p>
              <p>+252-615-94-84-59</p>
            </div>
            <div className="bg-gray-800 p-4 rounded">
              <p className="text-purple-400">Location</p>
              <p>Mogadishu, Somalia</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;