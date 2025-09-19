import React, { useState } from "react";
import Stepper from "./Stepper";

type Company = {
  id: number;
  name: string;
  image: string;
};

const companies: Company[] = [
  { id: 1, name: "Kate Morrison", image: "https://via.placeholder.com/50" },
  { id: 2, name: "ALi Baba", image: "https://via.placeholder.com/50" },
  { id: 3, name: "Kate Morrison", image: "https://via.placeholder.com/50" },
  { id: 4, name: "Taha Janjua", image: "https://via.placeholder.com/50" },
  { id: 5, name: "ALi Baba", image: "https://via.placeholder.com/50" },
];

const steps = [
  { id: 1, label: "Step 1", description: "Select Company" },
  { id: 2, label: "Step 2", description: "Create Department" },
  { id: 3, label: "Step 3", description: "Select Department" },
  { id: 4, label: "Step 4", description: "Create User" },
];

const SelectDepartment: React.FC = () => {
  const [selected, setSelected] = useState<number | null>(1);
  const [search, setSearch] = useState("");
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const filteredCompanies = companies.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCompletedSteps((prev) =>
        prev.includes(currentStep) ? prev : [...prev, currentStep]
      );
      setCurrentStep((prev) => prev + 1);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-white">
      {/* Sidebar with reusable Stepper */}
      <aside className="w-full md:w-1/4 bg-white shadow-md p-6">
        <Stepper steps={steps} currentStep={currentStep} completedSteps={completedSteps} />
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <div className="max-w-3xl mx-auto">


          {/* Select Company + Search */}
          <div className="mt-6 flex flex-col md:flex-row md:items-start md:justify-between gap-3">
            {/* Left side: heading + description */}
            <div>
              <h1 className="text-2xl font-semibold">
                Select Department
              </h1>
              <p className="text-gray-500 text-base">
                Choose the company to link this department and continue with setup.
              </p>
            </div>

            {/* Right side: search bar */}
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-1/3 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>


          {/* Company List */}
          {/* Company List */}
          <div className="mt-6 space-y-4">
            {filteredCompanies.map((company) => (
              <div
                key={company.id}
                onClick={() => setSelected(company.id)}
                className="flex items-center justify-between border border-gray-200 rounded-lg p-4 cursor-pointer hover:shadow-md transition bg-white"
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={company.image}
                    alt={company.name}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-gray-800 font-medium">{company.name}</p>
                    <p className="text-gray-500 text-sm">{company.name}</p>
                  </div>
                </div>

                {/* Selection indicator only */}
                <div
                  className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${selected === company.id ? "border-[#00A86B]" : "border-gray-300"
                    }`}
                >
                  {selected === company.id && (
                    <div className="h-3 w-3 rounded-full bg-[#00A86B]"></div>
                  )}
                </div>
              </div>
            ))}
          </div>


          {/* Next Button */}
          <div className="flex justify-end mt-6">
            <button
              onClick={handleNext}
              className="bg-[#00A86B]  text-white px-6 py-2 rounded-lg shadow-md"
            >
              Next
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SelectDepartment;
