import { Link } from "react-router-dom";

function Navbar({ handleLogout }) {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-purple-600">
          DevLinks
        </h1>

        <div className="flex gap-3">

          <Link
            to="/dashboard"
            className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            Links
          </Link>

          <Link
            to="/profile"
            className="border border-purple-600 text-purple-600 px-5 py-2 rounded-lg hover:bg-purple-50 transition"
          >
            Profile Details
          </Link>

          <Link
            to="/preview"
            className="border border-gray-300 px-5 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            Preview
          </Link>

        </div>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>
    </header>
  );
}

export default Navbar;