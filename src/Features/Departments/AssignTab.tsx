import React from "react";

interface AssignTabsProps {
  selectedTabs: string[];
  onChange: (tab: string) => void;
}

const AssignTabs: React.FC<AssignTabsProps> = ({ selectedTabs, onChange }) => {
  // Generate 30 dummy tabs
  const tabs = Array.from({ length: 30 }, (_, i) => `Process Records ${i + 1}`);

  return (
    <div className="space-y-3">
      {tabs.map((tab, index) => (
        <label
          key={index}
          className="flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 cursor-pointer transition"
        >
          <input
            type="checkbox"
            checked={selectedTabs.includes(tab)}
            onChange={() => onChange(tab)}
            className="w-4 h-4 accent-[#00A86B]"
          />
          <span className="text-sm text-gray-700">{tab}</span>
        </label>
      ))}
    </div>
  );
};

export default AssignTabs;
