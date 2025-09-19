import React, { useState } from "react";
import InputField from "../../ui/InputField";
import SelectField from "../../ui/SelectField";
import AssignTabs from "./AssignTab";
import UserCard from "../../ui/UserCard";
import { IoAddCircleOutline } from "react-icons/io5";
import Stepper from "../../ui/Stepper";

const AddDepartment: React.FC = () => {
  const [formData, setFormData] = useState({
    company: "",
    deptName: "",
    dptShortName: "",
    status: "",
    assignTab: "",
  });

  const [selectedTabs, setSelectedTabs] = useState<string[]>([]);
  const [showAssignTabs, setShowAssignTabs] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [search, setSearch] = useState("");
  const [currentStep, setCurrentStep] = useState(2);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  // ✅ Stepper data
  const steps = [
    { id: 1, label: "Step 1", description: "Select Company" },
    
    { id: 2, label: "Step 2", description: "Create Department" },
  ];

  const statuses = [
    { label: "Active", value: "active" },
    { label: "Inactive", value: "inactive" },
    { label: "Paused", value: "paused" },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const handleTabChange = (tab: string) => {
    setSelectedTabs((prev) =>
      prev.includes(tab) ? prev.filter((t) => t !== tab) : [...prev, tab]
    );
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.company) newErrors.company = "This field is required";
    if (!formData.deptName) newErrors.deptName = "This field is required";
    if (!formData.dptShortName) newErrors.dptShortName = "This field is required";
    if (!formData.status) newErrors.status = "This field is required";
    if (selectedTabs.length === 0) newErrors.assignTab = "Select at least one tab";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    console.log("Form submitted:", { ...formData, selectedTabs });

    setCompletedSteps((prev) =>
      prev.includes(currentStep) ? prev : [...prev, currentStep]
    );

    setCurrentStep(3); // move to review step
  };

  const handleCancel = () => {
    setFormData({
      company: "",
      deptName: "",
      dptShortName: "",
      status: "",
      assignTab: "",
    });
    setSelectedTabs([]);
    setErrors({});
    setShowAssignTabs(false);
    setCurrentStep(1);
    setCompletedSteps([]);
  };

  return (
    <div className="w-full p-5 bg-gray-50 h-full">
      {/* ✅ Breadcrumb Bar */}
      <div className="flex items-center gap-2 mb-4 text-gray-600 text-sm font-medium m-2">
        <img
          src="../../../public/assest/Images/sidebar/department.png"
          alt="Department"
          className="w-5 h-5"
        />
        <span className="text-gray-500">{">"}</span>
        <span className="text-[#00A86B]">Add Department</span>
      </div>

      {/* ✅ Stepper on Left, Form on Right */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Left side - Stepper */}
        <div className="md:col-span-1 bg-white py-3 h-44 px-3 rounded-lg">
          <Stepper
            steps={steps}
            currentStep={currentStep}
            completedSteps={completedSteps}
          />
        </div>

        {/* Right side - Form */}
        <div className="md:col-span-3">
          <div className="w-full p-6 bg-white rounded-2xl shadow-lg border">
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              Add New Department
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Please provide the following details to add department.
            </p>

            <UserCard
              name={formData.deptName || "Design Department"}
              email={formData.dptShortName || "Design Department"}
              onEdit={() => console.log("Edit department")}
              onDelete={() => console.log("Delete department")}
              showAvatar={false}
            />

            {/* ✅ Step-based form */}
            <form onSubmit={handleSubmit}>
              {currentStep === 1 && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border p-6">
                    <InputField
                      label="Department Name"
                      name="deptName"
                      value={formData.deptName}
                      onChange={handleChange}
                      placeholder="Name here..."
                      error={errors.deptName}
                    />
                    <InputField
                      label="Department Short Name"
                      name="dptShortName"
                      value={formData.dptShortName}
                      onChange={handleChange}
                      placeholder="Short name..."
                      error={errors.dptShortName}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 border p-8">
                    <SelectField
                      label="Status"
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      options={statuses}
                      error={errors.status}
                    />

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Assign Tab
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowAssignTabs(true)}
                        className="w-full px-4 py-2 border rounded-md bg-gray-50 text-left text-gray-700 hover:bg-gray-100"
                      >
                        Select Tabs
                      </button>
                      {errors.assignTab && (
                        <p className="text-sm text-red-500 mt-1">{errors.assignTab}</p>
                      )}
                    </div>
                  </div>
                </>
              )}

              {currentStep === 3 && (
                <div className="p-6 border mt-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    Review Department Details
                  </h3>
                  <ul className="text-sm text-gray-700 space-y-2">
                    <li>
                      <strong>Department Name:</strong> {formData.deptName}
                    </li>
                    <li>
                      <strong>Short Name:</strong> {formData.dptShortName}
                    </li>
                    <li>
                      <strong>Status:</strong> {formData.status}
                    </li>
                    <li>
                      <strong>Assigned Tabs:</strong>{" "}
                      {selectedTabs.length > 0 ? selectedTabs.join(", ") : "None"}
                    </li>
                  </ul>
                </div>
              )}

              {currentStep === 1 && (
                <div className="mt-6 gap-2 flex items-center text-[#00A86B] cursor-pointer hover:underline">
                  <IoAddCircleOutline className="text-green-600 w-5 h-5" />
                  <span>Add another department</span>
                </div>
              )}

              <div className="mt-6 flex justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100"
                >
                  Previous
                </button>
                {currentStep < 3 ? (
                  <button
                    type="submit"
                    className="px-6 py-2 bg-[#00A86B] text-white rounded-lg focus:ring-2 focus:ring-[#00A86B]"
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => console.log("Final Save", formData, selectedTabs)}
                    className="px-6 py-2 bg-[#00A86B] text-white rounded-lg focus:ring-2 focus:ring-[#00A86B]"
                  >
                    Save
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Assign Tabs Side Drawer */}
      {showAssignTabs && (
        <div className="fixed inset-0 flex justify-end z-50">
          <div
            className="absolute inset-0 bg-black bg-opacity-40"
            onClick={() => setShowAssignTabs(false)}
          ></div>
          <div className="relative w-full sm:w-[420px] bg-white h-full shadow-lg flex flex-col">
            <div className="flex justify-between items-center border-b px-6 py-4">
              <h2 className="text-lg font-semibold text-gray-900">Assign Tabs</h2>
              <button
                onClick={() => setShowAssignTabs(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <h3 className="text-md font-semibold text-gray-800 mb-1">
                Assign Tabs
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                Select and assign the required access tabs.
              </p>
              <div className="relative mb-4">
                <span className="absolute left-3 top-2.5 text-gray-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </span>
                <input
                  type="text"
                  placeholder="Search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00A86B] focus:border-[#00A86B]"
                />
              </div>
              <AssignTabs selectedTabs={selectedTabs} onChange={handleTabChange} />
            </div>
            <div className="border-t px-6 py-4 flex justify-end gap-3 bg-white sticky bottom-0">
              <button
                type="button"
                onClick={() => setShowAssignTabs(false)}
                className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  console.log("Assigned Tabs:", selectedTabs);
                  setShowAssignTabs(false);
                }}
                className="px-5 py-2 bg-[#00A86B] text-white rounded-lg hover:bg-green-600"
              >
                Assign Tabs
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddDepartment;


