import React from "react";

interface SidebarLink {
  id: string;
  label: string;
  icon: React.ReactNode;
  href?: string;
}

interface UserInfo {
  name: string;
  email: string;
  avatar: string;
}

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
  links: SidebarLink[];
  footerLinks?: SidebarLink[];
  user: UserInfo;
  onLogout?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  toggleSidebar,
  links,
  footerLinks = [],
  user,
  onLogout,
}) => {
  const [activeLink, setActiveLink] = React.useState<string>(links[0]?.id ?? "");

  const handleLinkClick = (id: string) => {
    setActiveLink(id);
  };

  return (
    <div
      className={`fixed inset-y-0 left-0 z-50 bg-white shadow-lg transition-all duration-300 ease-in-out ${isOpen ? "w-64" : "w-16"
        }`}
    >
      {/* Logo + Toggle */}
      <div className="flex items-center justify-between p-4 border-b">
        <img
          src="https://via.placeholder.com/100x40"
          alt="Logo"
          className={`h-10 transition-all duration-300 ${isOpen ? "block" : "hidden"}`}
        />
        <button
          className="text-gray-600 bg-white rounded-full shadow p-2 hover:text-gray-900"
          onClick={toggleSidebar}
        >
          {isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          )}
        </button>
      </div>

      {/* Main Links */}
     <nav className="flex flex-col mt-4 px-5">
  {links.map((link) => (
    <a
      key={link.id}
      href={link.href ?? "#"}
      onClick={() => handleLinkClick(link.id)}
      className={`flex items-center p-3 transition-all duration-200 rounded-lg
        ${
          activeLink === link.id
            ? "bg-[#EBFFF8]"
            : "hover:bg-gray-100"
        }`}
    >
      <span
        className={`mr-3 pl-2 border-l-4 ${
          activeLink === link.id
            ? "border-[#00A86B]"
            : "border-transparent"
        }`}
      >
        {link.icon}
      </span>
      {isOpen && (
        <span
          className={`${
            activeLink === link.id ? "font-medium text-gray-900" : "text-gray-700"
          }`}
        >
          {link.label}
        </span>
      )}
    </a>
  ))}
</nav>



      {/* Footer */}
      <div className="absolute bottom-0 w-full p-4 flex flex-col gap-2">
        {footerLinks.map((link) => (
          <a
            key={link.id}
            href={link.href ?? "#"}
            onClick={() => handleLinkClick(link.id)}
            className={`flex items-center p-2 transition-all duration-200 rounded-lg ${activeLink === link.id
                ? "bg-[#EBFFF8] border-l-4 border-[#00A86B]"
                : "hover:bg-gray-100"
              }`}
          >
            <span className="mr-3">{link.icon}</span>
            {isOpen && <span>{link.label}</span>}
          </a>
        ))}

        {/* User */}
        <div
          className={`flex items-center border border-gray-200 p-2 transition-all duration-200 rounded-lg cursor-pointer ${activeLink === "profile"
              ? "bg-[#EBFFF8] border-l-4 border-[#00A86B]"
              : "hover:bg-gray-100"
            }`}
          onClick={() => handleLinkClick("profile")}
        >
          <img
            src={user.avatar}
            alt={user.name}
            className="w-10 h-10 rounded-full mr-3"
          />

          {isOpen && (
            <div className="flex flex-col w-full">
              <span>{user.name}</span>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>{user.email}</span>
                {/* Logout icon */}
                {onLogout && (
                  <svg
                    onClick={onLogout}
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-gray-500 cursor-pointer"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1m0-11V5"
                    />
                  </svg>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
