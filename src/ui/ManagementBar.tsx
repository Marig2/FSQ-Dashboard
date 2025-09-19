import React from "react";
import { Link } from "react-router-dom";

interface ManagementBarProps {
  title: string;       // Dynamic title
  addPath: string;     // Path for "Add New" button
}

const ManagementBar: React.FC<ManagementBarProps> = ({ title, addPath }) => {
  return (
    <div className="px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
      {/* Left side: Title */}
      <div className="text-xl font-bold text-gray-800">{title}</div>

      {/* Right side: Controls */}
      <div className="flex items-center gap-2">
        {/* Search bar */}
        <input
          type="text"
          placeholder="Search..."
          className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-700"
        />

        {/* Filter dropdown */}
        <div className="relative inline-block">
          <img
            src="../../public/assest/Images/Management bar/filter.png"
            alt="filter"
            className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
            width={15}
            height={15}
          />
          <select className="appearance-none border rounded-lg pl-10 pr-8 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-500">
            <option value="">Filter</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {/* Sort dropdown */}
        <div className="relative inline-block">
          <img
            src="../../public/assest/Images/Management bar/sort.png"
            alt="sort"
            className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
            width={16}
            height={16}
          />
          <select className="appearance-none border rounded-lg pl-10 pr-8 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-500">
            <option value="">Sort</option>
            <option value="asc">A-Z</option>
            <option value="desc">Z-A</option>
          </select>
        </div>

        {/* Add New button */}
        <Link
          to={addPath}
          className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-600 flex items-center gap-2"
        >
          <img
            src="../../public/assest/Images/Management bar/add.png"
            alt="add"
            width={16.67}
            height={16.67}
            className="inline-block"
          />
          Add New
        </Link>
      </div>
    </div>
  );
};

export default ManagementBar;
