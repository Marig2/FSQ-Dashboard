import React from "react";
import { NavLink } from "react-router-dom";


interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
  const [activeLink, setActiveLink] = React.useState<string>("dashboard");

  const links = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/",
    icon: (
      <img
        src="../../../public/assest/Images/sidebar/dashboard.png"
        alt="Dashboard"
        width={17}
        height={15}
      />
    ),
  },
  {
    id: "companies",
    label: "Companies",
    path: "/companies",
    icon: (
      <img
        src="../../../public/assest/Images/sidebar/company.png"
        alt="Companies"
        width={17}
        height={15}
      />
    ),
  },
  {
    id: "departments",
    label: "Departments",
    path: "/departments",
    icon: (
      <img
        src="../../../public/assest/Images/sidebar/department.png"
        alt="Departments"
        width={17}
        height={15}
      />
    ),
  },
  {
    id: "userManagement",
    label: "User Management",
    path: "/users",
    icon: (
      <img
        src="../../../public/assest/Images/sidebar/user.png"
        alt="User Management"
        width={17}
        height={15}
      />
    ),
  },
  {
    id: "roles",
    label: "Roles & Permissions",
    path: "/roles",
    icon: (
      <img
        src="../../../public/assest/Images/sidebar/role.png"
        alt="Roles & Permissions"
        width={17}
        height={15}
      />
    ),
  },
];



  return (
    <div
      className={`fixed inset-y-0 left-0 z-50 bg-white shadow-lg transition-all duration-300 ease-in-out ${isOpen ? "w-64" : "w-16"
        }`}
    >
      {/* Logo + Toggle (unchanged) */}
      <div className="flex items-center justify-between p-4 border-b">
        <img
          src="../../../public/assest/Images/sidebar/logo.png"
          alt="Logo"
          className={`h-10 transition-all duration-300 ${isOpen ? "block" : "hidden"}`}
        />
        <button
          className="text-gray-600 bg-white rounded-full shadow p-2 hover:text-gray-900"
          onClick={toggleSidebar}
        >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          )}
        </button>
      </div>

      {/* Main Links */}
      <nav className="flex flex-col mt-4 px-4">
  {links.map((link) => (
    <NavLink
      key={link.id}
      to={link.path}
      className={({ isActive }) =>
        `flex items-center p-3 transition-all duration-200 rounded-lg ${
          isActive ? "bg-[#EBFFF8]" : "hover:bg-gray-100"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={`flex items-center justify-center ${
              isOpen ? "mr-3 pl-2 border-l-4" : "w-full"
            } ${isActive ? "border-[#00A86B]" : "border-transparent"}`}
          >
            <span
              className={`transition-transform duration-200 ${
                isOpen ? "w-[17px] h-[15px]" : "w-[24px] h-[22px] scale-110"
              }`}
            >
              {link.icon}
            </span>
          </span>
          {isOpen && <span>{link.label}</span>}
        </>
      )}
    </NavLink>
  ))}
</nav>






      {/* Footer */}
      <div className="absolute bottom-0 w-full p-4 flex flex-col gap-2 shadow-lg">
        {/* Settings */}
        <a
          href="#"
          onClick={() => setActiveLink("settings")}
          className={`flex items-center p-2 transition-all duration-200 rounded-lg 
      ${activeLink === "settings" ? "bg-[#EBFFF8] border-l-4 border-[#00A86B]" : "hover:bg-gray-100"}`}
        >
          <span
            className={`flex items-center justify-center ${isOpen ? "mr-2 pl-2 border-l-4" : "w-full"
              } ${activeLink === "settings" ? "border-[#00A86B]" : "border-transparent"
              }`}
          >
            <img
              src="../../../public/assest/Images/sidebar/setting.png"
              alt="setting"
              className={`transition-all duration-200 ${isOpen ? "w-[17px] h-[17px]" : "w-7 h-7"
                }`}
            />
          </span>
          {isOpen && <span>Settings</span>}
        </a>

        {/* Profile */}
        <div
          className={`flex items-center border border-gray-200 p-2 transition-all duration-200 rounded-lg cursor-pointer 
      ${activeLink === "profile" ? "bg-[#EBFFF8] border-l-4 border-[#00A86B]" : "hover:bg-gray-100"}`}
          onClick={() => setActiveLink("profile")}
        >
          <div
            className={`flex items-center justify-center ${isOpen ? "mr-3" : "w-full"
              }`}
          >
            <img
              src="../../../public/assest/Images/sidebar/profile.png"
              alt="User"
              className={`rounded-full transition-all duration-200 ${isOpen ? "w-10 h-10" : "w-12 h-12"
                }`}
            />
          </div>

          {isOpen && (
            <div className="flex flex-col w-full">
              <span>John Doe</span>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>john@example.com</span>
                <img
                  src="../../../public/assest/Images/sidebar/exit.png"
                  alt="exit"
                  width={15}
                  height={14}
                />
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};

export default Sidebar;
