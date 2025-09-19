// components/SelectField.tsx
import React, { SelectHTMLAttributes } from "react";

interface Option {
    label: string;
    value: string | number;
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    name: string;
    value: string | number;
    options: Option[];
    error?: string;
    className?: string;
}

const SelectField: React.FC<SelectFieldProps> = ({
    label,
    name,
    value,
    onChange,
    options,
    error,
    className = "",
    ...props
}) => {
    return (
        <div className="w-full mb-4">
            {label && (
                <label
                    htmlFor={name}
                    className="block mb-1 text-sm font-medium text-gray-700"
                >
                    {label}
                </label>
            )}

            <select
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A86B] 
          ${error ? "border-red-500" : "border-gray-300"} ${className}`}
                {...props}
            >
                <option value="" disabled>
                    Select
                </option>
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>

            {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
        </div>
    );
};

export default SelectField;
