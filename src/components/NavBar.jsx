import { FaDownload } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 shadow-md bg-white">
      {/* Left: Logo */}
      <div className="flex items-center space-x-2">
        <img src="https://upload.wikimedia.org/wikipedia/commons/b/bf/Vrbo_Logo.svg" />
        <span className="font-bold text-xl text-gray-800">Vrbo</span>
      </div>

      {/* Right: Menu Items */}
      <div className="flex items-center space-x-6 text-sm text-gray-800">
        <button className="flex items-center border rounded-full px-3 py-1 hover:bg-gray-100 transition">
          <FaDownload className="mr-1" />
          Get the app
        </button>
        <div className="flex items-center space-x-1">
          <span>USD</span>
          <img
            src="https://flagcdn.com/us.svg"
            alt="US Flag"
            className="h-4 w-6 object-cover"
          />
        </div>
        <span className="hover:underline cursor-pointer">Trip Boards</span>
        <span className="hover:underline cursor-pointer">List your property</span>
        <span className="hover:underline cursor-pointer">Help</span>
        <span className="hover:underline cursor-pointer">My trips</span>
        <span className="hover:underline cursor-pointer">Sign in</span>
      </div>
    </nav>
  );
};

export default Navbar;
