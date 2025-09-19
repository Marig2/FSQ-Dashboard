import React, { useState } from "react";
import DeleteDialog from "../../ui/DeleteDialog";
import ManagementBar from "../../ui/ManagementBar";

const DepartmentData: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<{ id: number; type: "assign" | "actions" } | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<number | null>(null);

 const companies = [
  {
    id: 1,
    name: "Tech Corp",
    shortName: "TC",
    AssociateCompany: "Tech Crop",
    status: "Active",
    assignTab: "Assign Tabs",
    logo: "../../../public/assest/Images/Company Images/Avatar.png",
  },
  {
    id: 2,
    name: "Global Finance Ltd",
    shortName: "GFL",
    AssociateCompany: "FinServe Group",
    status: "Active",
    assignTab: "Assign Tabs",
    logo: "../../../public/assest/Images/Company Images/Avatar.png",
  },
  {
    id: 3,
    name: "HealthCare Plus",
    shortName: "HCP",
    AssociateCompany: "Medico Group",
    status: "Inactive",
    assignTab: "Assign Tabs",
    logo: "../../../public/assest/Images/Company Images/Avatar.png",
  },
  {
    id: 4,
    name: "EduSmart Academy",
    shortName: "ESA",
    AssociateCompany: "Learning Hub",
    status: "Active",
    assignTab: "Assign Tabs",
    logo: "../../../public/assest/Images/Company Images/Avatar.png",
  },
  {
    id: 5,
    name: "Green Energy Inc",
    shortName: "GEI",
    AssociateCompany: "Eco Group",
    status: "Paused",
    assignTab: "Assign Tabs",
    logo: "../../../public/assest/Images/Company Images/Avatar.png",
  },
  {
    id: 6,
    name: "LogiTrack Solutions",
    shortName: "LTS",
    AssociateCompany: "Transpo Group",
    status: "Active",
    assignTab: "Assign Tabs",
    logo: "../../../public/assest/Images/Company Images/Avatar.png",
  },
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

  return (
    <div className="overflow-x-auto bg-white rounded-lg border h-screen">
      <ManagementBar title="Department Management" addPath="/selectCompany"/>
      {companies.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-12 h-12 mb-4 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5 9 6.343 9 8s1.343 3 3 3z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4.5 8-12a8 8 0 10-16 0c0 7.5 8 12 8 12z" />
          </svg>
          <p className="text-lg font-medium">No Department to Show</p>
        </div>
      ) : (
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-2 text-center">ID</th>
              <th className="px-4 py-2 text-center">Company Name</th>
              <th className="px-4 py-2 text-center">Short Name</th>
              <th className="px-4 py-2 text-center">Associated Company</th>
              <th className="px-4 py-2 text-center">Assign Tabs</th>
              <th className="px-4 py-2 text-center">Status</th>
              <th className="px-4 py-2 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {companies.map((company) => (
              <tr key={company.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 text-center">{company.id}</td>
                <td className="px-4 py-2 flex items-center gap-2">
                  <img src={company.logo} alt={company.name} className="w-10 h-10 rounded-full border" />
                  <span>{company.name}</span>
                </td>
                <td className="px-4 py-2 text-center">{company.shortName}</td>
                <td className="px-4 py-2 text-center">{company.AssociateCompany}</td>

                {/* Assign Tabs dropdown */}
                <td className="px-4 py-2 relative text-center">
                  <button
                    onClick={() =>
                      setOpenMenu(openMenu?.id === company.id && openMenu.type === "assign" ? null : { id: company.id, type: "assign" })
                    }
                    className="text-green-700 underline font-semibold"
                  >
                    {company.assignTab}
                  </button>

                  {openMenu?.id === company.id && openMenu.type === "assign" && (
                    <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-40 bg-white border rounded-lg shadow-lg z-10">
                      <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left">
                        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 20h9" />
                        </svg>
                        Edit
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        View
                      </button>
                      <button
                        onClick={() => handleDeleteClick(company.id)}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left"
                      >
                        <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6" />
                        </svg>
                        Delete
                      </button>
                    </div>
                  )}
                </td>

                {/* Status */}
                <td className="px-4 py-2 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusClasses[company.status]}`}>
                    {company.status}
                  </span>
                </td>

                {/* Actions dropdown */}
                <td className="px-4 py-2 relative text-center">
                  <button
                    onClick={() =>
                      setOpenMenu(openMenu?.id === company.id && openMenu.type === "actions" ? null : { id: company.id, type: "actions" })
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
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zm0 6a.75.75 0 110-1.5.75.75 0 010 1.5zm0 6a.75.75 0 110-1.5.75.75 0 010 1.5z" />
                    </svg>
                  </button>

                  {openMenu?.id === company.id && openMenu.type === "actions" && (
                    <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg z-10">
                      <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left">Edit</button>
                      <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 w-full text-left">View</button>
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
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6" />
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
      )}

      {/* Delete Dialog */}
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

export default DepartmentData;
