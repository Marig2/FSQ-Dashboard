import React, { useState } from "react";


import Sidebar from "../../ui/Sidebar";
import Header from "../../ui/Header";

const Layout: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar
        isOpen={isOpen}
        toggleSidebar={() => setIsOpen(!isOpen)}
        links={}
        footerLinks={[
          { id: "settings", label: "Settings", icon: "⚙️", href: "#" },
        ]}
        user={{
          name: "John Doe",
          email: "john@example.com",
          avatar: "https://via.placeholder.com/40",
        }}
        onLogout={() => alert("Logging out...")}
      />

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        {/* Header */}
        <Header
          isOpen={isOpen}
          showSearch
          onSearch={(value) => console.log("Searching:", value)}
          actions={[
            {
              id: "notifications",
              icon: (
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
              ),
              onClick: () => alert("Notifications clicked"),
            },
          ]}
          user={{
            name: "John Doe",
            avatar: "https://via.placeholder.com/40",
          }}
        />

        {/* Page content area */}
        
      </div>
    </div>
  );
};

export default Layout;
