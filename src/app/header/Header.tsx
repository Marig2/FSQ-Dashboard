interface HeaderProps {
  isOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ isOpen }) => {
  return (
    <header
      className={`bg-white p-2 rounded-lg flex justify-between items-center 
        ${isOpen ? "ml-64" : "ml-16"} 
        transition-all duration-300 ease-in-out`}
    >
      {/* Left: Search */}
      <div className="flex items-center relative">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search"
          className="border rounded-lg pl-10 pr-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
        />
      </div>

      {/* Right: Bell + Profile */}
      <div className="flex items-center">
        <button className="mr-4">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
        </button>
        <div className="flex items-center">
          <img
            src="https://via.placeholder.com/40"
            alt="User"
            className="w-10 h-10 rounded-full border mr-2"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
