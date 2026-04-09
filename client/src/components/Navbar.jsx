import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* LOGO */}
        <h1 className="text-xl font-bold text-blue-600 cursor-pointer">
          EduManage
        </h1>

        {/* MENU */}
        <div className="space-x-6 hidden md:flex">
          <Link to="/" className="hover:text-blue-500">Home</Link>
          <Link to="/about" className="hover:text-blue-500">About</Link>
          <Link to="/contact" className="hover:text-blue-500">Contact</Link>
        </div>

        {/* BUTTONS */}
        <div className="space-x-3">
          <Link
            to="/login"
            className="border px-4 py-1 rounded hover:bg-gray-100 transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600 transition"
          >
            Register
          </Link>
        </div>

      </div>
    </div>
  );
}