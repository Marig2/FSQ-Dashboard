import React from "react";

interface HeaderAction {
  id: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

interface UserInfo {
  name: string;
  avatar: string;
}

interface HeaderProps {
  isOpen: boolean; // controls sidebar offset
  showSearch?: boolean;
  onSearch?: (value: string) => void;
  actions?: HeaderAction[];
  user: UserInfo;
}

const Header: React.FC<HeaderProps> = ({
  isOpen,
  showSearch = true,
  onSearch,
  actions = [],
  user,
}) => {
  return (
    <header
      className={`bg-white p-2 rounded-lg flex justify-between items-center 
        ${isOpen ? "ml-64" : "ml-16"} 
        transition-all duration-300 ease-in-out fixed top-0 left-0 right-0 z-40`}
    >
      {/* Left: Search */}
      {showSearch && (
        <div className="flex items-center relative w-full max-w-xs sm:max-w-sm md:max-w-md">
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
            onChange={(e) => onSearch?.(e.target.value)}
            className="border rounded-lg pl-10 pr-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-green-400 text-sm sm:text-base"
          />
        </div>
      )}

      {/* Right: Actions + User */}
      <div className="flex items-center ml-2 sm:ml-4">
        {/* Actions (Bell, custom icons, etc.) */}
        {actions.map((action) => (
          <button
            key={action.id}
            className="mr-2 sm:mr-4 text-gray-600 hover:text-gray-800"
            onClick={action.onClick}
          >
            {action.icon}
          </button>
        ))}

        {/* User */}
        <div className="flex items-center">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
