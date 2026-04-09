export default function Footer() {
  return (
    <div className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        
        {/* BRAND */}
        <div>
          <h2 className="text-xl font-bold mb-2">EduManage</h2>
          <p className="text-gray-400">
            Smart school management system for modern education.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Admissions</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <p className="text-gray-400">Email: support@edu.com</p>
          <p className="text-gray-400">Phone: +91 9876543210</p>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="text-center text-gray-500 pb-4">
        © 2026 EduManage. All rights reserved.
      </div>
    </div>
  );
}