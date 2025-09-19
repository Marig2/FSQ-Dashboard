import React, { useState } from "react";
import DeleteDialog from "../../ui/DeleteDialog";
import ManagementBar from "../../ui/ManagementBar";

const CompanyData: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<number | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<number | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5; // change based on your data

  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const companies = [
    { id: 1, name: "Tech Corp", shortName: "TC", email: "info@techcorp.com", phone: "+1 555-1234", address: "123 Silicon Valley, CA", status: "Active", logo: "../../../public/assest/Images/Company Images/Avatar.png" },
    { id: 2, name: "System Limited", shortName: "SL", email: "info@techcorp.com", phone: "+1 555-1234", address: "123 Silicon Valley, CA", status: "Active",logo: "../../../public/assest/Images/Company Images/Avatar (1).png"},
    { id: 3, name: "NetSol", shortName: "NetSol", email: "info@techcorp.com", phone: "+1 555-1234", address: "123 Silicon Valley, CA", status: "Active", logo:  "../../../public/assest/Images/Company Images/Avatar.png" },
    { id: 4, name: "Devsinc", shortName: "Devsinc", email: "info@techcorp.com", phone: "+1 555-1234", address: "123 Silicon Valley, CA", status: "InActive", logo:  "../../../public/assest/Images/Company Images/Avatar.png"},
    { id: 5, name: "Confiz", shortName: "Confiz", email: "info@techcorp.com", phone: "+1 555-1234", address: "123 Silicon Valley, CA", status: "Paused", logo:  "../../../public/assest/Images/Company Images/Avatar.png"},
    { id: 6, name: "10 Pearl", shortName: "10 Pearl", email: "info@techcorp.com", phone: "+1 555-1234", address: "123 Silicon Valley, CA", status: "Active", logo:  "../../../public/assest/Images/Company Images/Avatar.png"},
  ];

  const statusClasses: Record<string, string> = {
    Active: "bg-green-100 text-green-700",
    InActive: "bg-red-100 text-red-700",
    Paused: "bg-orange-100 text-orange-700",
  };

  const handleDeleteClick = (id: number) => {
    setSelectedCompany(id);
    setIsDialogOpen(true);
    setOpenMenu(null);
  };

  const handleConfirmDelete = () => {
    console.log("Company deleted:", selectedCompany);
    setIsDialogOpen(false);
    setSelectedCompany(null);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === companies.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(companies.map((c) => c.id));
    }
  };

  const toggleSelectOne = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="overflow-x-auto bg-white rounded-lg border h-screen flex flex-col">
      <ManagementBar title="Company Management" addPath="/companies/add"/>
      {companies.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500 flex-grow">
          {/* Empty State */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-12 h-12 mb-4 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5 9 6.343 9 8s1.343 3 3 3z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 22s8-4.5 8-12a8 8 0 10-16 0c0 7.5 8 12 8 12z"
            />
          </svg>
          <p className="text-lg font-medium">No Company to Show</p>
        </div>
      ) : (
        <>
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            {/* Table Headings */}
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2 text-center">
                  <input
                    type="checkbox"
                    checked={selectedIds.length === companies.length}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="px-4 py-2 text-center">ID</th>
                <th className="px-4 py-2 text-center">Company Name</th>
                <th className="px-4 py-2 text-center">Short Name</th>
                <th className="px-4 py-2 text-center">Email Address</th>
                <th className="px-4 py-2 text-center">Phone Number</th>
                <th className="px-4 py-2 text-center">Address</th>
                <th className="px-4 py-2 text-center">Status</th>
                <th className="px-4 py-2 text-center">Actions</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-gray-200">
              {companies.map((company) => (
                <tr key={company.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 text-center">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(company.id)}
                      onChange={() => toggleSelectOne(company.id)}
                    />
                  </td>
                  <td className="px-4 py-2 text-center">{company.id}</td>
                  <td className="px-4 py-2 flex items-center gap-2">
                    <img
                      src={company.logo}
                      alt={company.name}
                      width={40}
                      height={40}
                      className="rounded-full border"
                    />
                    <span>{company.name}</span>
                  </td>
                  <td className="px-4 py-2 text-center">{company.shortName}</td>
                  <td className="px-4 py-2 text-center">{company.email}</td>
                  <td className="px-4 py-2 text-center">{company.phone}</td>
                  <td className="px-4 py-2 text-center">{company.address}</td>
                  <td className="px-4 py-2 text-center">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${statusClasses[company.status]}`}
                    >
                      {company.status}
                    </span>
                  </td>
                  <td className="px-4 py-2 relative text-center">
                    {/* Actions dropdown */}
                    <button
                      onClick={() =>
                        setOpenMenu(openMenu === company.id ? null : company.id)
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

                    {openMenu === company.id && (
                      <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg z-10">
                        <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left">
                          Edit
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left">
                          View
                        </button>
                        <button
                          onClick={() => handleDeleteClick(company.id)}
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
            {/* Previous Button */}
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              className="flex items-center px-3 py-1 text-sm text-gray-700 bg-white border rounded-md disabled:opacity-50"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Previous
            </button>

            {/* Page Numbers */}
            <div className="flex space-x-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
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
              ))}
            </div>

            {/* Next Button */}
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              className="flex items-center px-3 py-1 text-sm text-gray-700 bg-white border rounded-md disabled:opacity-50"
            >
              Next
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 ml-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </>
      )}

      {/* Confirmation Dialog */}
      <DeleteDialog
        isOpen={isDialogOpen}
        title="Delete Company"
        description="This will remove the company from the system."
        confirmLabel="Delete"
        onConfirm={handleConfirmDelete}
        onClose={() => setIsDialogOpen(false)}
      />
    </div>
  );
};

export default CompanyData;
