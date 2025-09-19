import React, { useState } from "react";
import DeleteDialog from "../../ui/DeleteDialog";
import ManagementBar from "../../ui/ManagementBar";

const RoleData: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<number | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 3;

  // Dummy roles data (replace with API/data later)
  const roles = [
    {
      id: 1,
      role: "Admin",
      description: "Full system access with user management",
      assignTabs: "36 Tabs",
    },
    {
      id: 2,
      role: "Manager",
      description: "Manage teams, reports and analytics",
      assignTabs: "36 Tabs",
    },
    {
      id: 3,
      role: "Employee",
      description: "Access to tasks and personal data",
      assignTabs: "36 Tabs",
    },
  ];

  const handleDeleteClick = (id: number) => {
    setSelectedRole(id);
    setIsDialogOpen(true);
    setOpenMenu(null);
  };

  const handleConfirmDelete = () => {
    console.log("Role deleted:", selectedRole);
    setIsDialogOpen(false);
    setSelectedRole(null);
  };

  return (
    <div className="overflow-x-auto bg-white rounded-lg border h-screen flex flex-col">
      <ManagementBar title="Role Management" />

      {roles.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500 flex-grow">
          <p className="text-lg font-medium">No Roles to Show</p>
        </div>
      ) : (
        <>
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            {/* Table Headings */}
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2 text-center">Role</th>
                <th className="px-4 py-2 text-center">Description</th>
                <th className="px-4 py-2 text-center">Assign Tabs</th>
                <th className="px-4 py-2 text-center">Actions</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-gray-200">
              {roles.map((role) => (
                <tr key={role.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 text-center font-medium text-gray-800">
                    {role.role}
                  </td>
                  <td className="px-4 py-2 text-center text-gray-600">
                    {role.description}
                  </td>
                  <td className="px-4 py-2 text-center">{role.assignTabs}</td>
                  <td className="px-4 py-2 relative text-center">
                    {/* Actions dropdown */}
                    <button
                      onClick={() =>
                        setOpenMenu(openMenu === role.id ? null : role.id)
                      }
                      className="p-2 rounded hover:bg-gray-200"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5 text-gray-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zm0 6a.75.75 0 110-1.5.75.75 0 010 1.5zm0 6a.75.75 0 110-1.5.75.75 0 010 1.5z"
                        />
                      </svg>
                    </button>

                    {openMenu === role.id && (
                      <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg z-10">
                        <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left">
                          Edit
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left">
                          View
                        </button>
                        <button
                          onClick={() => handleDeleteClick(role.id)}
                          className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-4 h-4 text-red-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex items-center justify-between px-4 py-3 border-t bg-gray-50">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              className="flex items-center px-3 py-1 text-sm text-gray-700 bg-white border rounded-md disabled:opacity-50"
            >
              Previous
            </button>

            <div className="flex space-x-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-1 text-sm border rounded-md ${
                      currentPage === page
                        ? "bg-gray-100 text-black"
                        : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}
            </div>

            <button
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              className="flex items-center px-3 py-1 text-sm text-gray-700 bg-white border rounded-md disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}

      {/* Confirmation Dialog */}
      <DeleteDialog
        isOpen={isDialogOpen}
        title="Delete Role"
        description="This will remove the role from the system."
        confirmLabel="Delete"
        onConfirm={handleConfirmDelete}
        onClose={() => setIsDialogOpen(false)}
      />
    </div>
  );
};

export default RoleData;
