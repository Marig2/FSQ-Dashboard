import React from "react";
import { FaUserCircle } from "react-icons/fa";
import { FiEdit3 } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";

interface UserCardProps {
  name: string;
  email: string;
  photo?: string;
  onEdit: () => void;
  onDelete: () => void;
  showAvatar?: boolean; // ✅ new prop to control avatar visibility
}

const UserCard: React.FC<UserCardProps> = ({
  name,
  email,
  photo,
  onEdit,
  onDelete,
  showAvatar = true, // default: true (for users)
}) => {
  return (
    <div className="flex items-center justify-between border rounded-lg p-4 bg-gray-50 mb-7 shadow-sm hover:shadow-md transition">
      {/* Left side - Avatar + Info */}
      <div className="flex items-center gap-3">
        {showAvatar && ( // ✅ only show avatar if allowed
          <>
            {photo ? (
              <img
                src={photo}
                alt={name}
                className="w-12 h-12 rounded-full object-cover"
              />
            ) : (
              <FaUserCircle className="w-12 h-12 text-gray-500" />
            )}
          </>
        )}

        <div>
          <h3 className="font-medium text-gray-800">{name}</h3>
          <p className="text-sm text-gray-500">{email}</p>
        </div>
      </div>

      {/* Right side - Actions */}
      <div className="flex gap-3">
        <button
          onClick={onEdit}
          className="text-gray-700 hover:text-blue-800 transition"
        >
          <FiEdit3 className="w-5 h-5" />
        </button>
        <button
          onClick={onDelete}
          className="text-gray-700 hover:text-red-800 transition"
        >
          <RiDeleteBin6Line className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default UserCard;
