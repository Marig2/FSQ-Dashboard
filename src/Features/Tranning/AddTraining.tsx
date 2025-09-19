import { useState } from "react";
import InputField from "../../ui/InputField";
import SelectField from "../../ui/SelectField";

export default function AddTrainingForm() {
    const [formData, setFormData] = useState({
        title: "",
        category: "",
        status: "",
        duration: "",
        durationUnit: "days",
        mode: "",
        description: "",
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const categories = [
        { value: "", label: "Select" },
        { value: "tech", label: "Technology" },
        { value: "management", label: "Management" },
        { value: "softskills", label: "Soft Skills" },
    ];

    const statuses = [
        { value: "", label: "Select" },
        { value: "active", label: "Active" },
        { value: "inactive", label: "Inactive" },
    ];

    const modes = [
        { value: "", label: "Select" },
        { value: "online", label: "Online" },
        { value: "offline", label: "Offline" },
        { value: "hybrid", label: "Hybrid" },
    ];



    // ✅ handleChange only updates formData
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // ✅ cancel resets state
    const handleCancel = () => {
        setFormData({
            title: "",
            category: "",
            status: "",
            duration: "",
            durationUnit: "days",
            mode: "",
            description: "",
        });
        setErrors({});
    };

    // ✅ validation with correct keys
    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.title) newErrors.title = "This field is required";
        if (!formData.category) newErrors.category = "This field is required";
        if (!formData.status) newErrors.status = "This field is required";
        if (!formData.duration) newErrors.duration = "This field is required";
        if (!formData.durationUnit) newErrors.durationUnit = "This field is required";
        if (!formData.mode) newErrors.mode = "This field is required";
        if (!formData.description) newErrors.description = "This field is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // ✅ submit checks validation
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        console.log("Submitted Data:", formData);
    };

    return (
        <div className="w-full mx-auto p-6">
            {/* Title & Subtitle */}
            <h1 className="text-2xl font-bold mb-1">Add New Training</h1>
            <p className="text-gray-600 mb-6">
                Please provide the following details to add training.
            </p>

            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <InputField
                        label="Training Title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Enter training title"
                        error={errors.title}
                    />

                    <SelectField
                        label="Category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        options={categories}
                        error={errors.category}
                    />

                    <SelectField
                        label="Status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        options={statuses}
                        error={errors.status}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="w-full">
                        <label className="block mb-1 font-medium">Duration</label>
                        <div className="relative flex items-center">
                            {/* Duration input */}
                            <input
                                type="number"
                                name="duration"
                                value={formData.duration}
                                onChange={handleChange}
                                placeholder="Enter duration"
                                className={`w-full px-3 py-2 pr-28 border rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00A86B] ${errors.duration ? "border-red-500" : "border-gray-300"
                                    }`}
                            />

                            {/* Duration unit select embedded */}
                            <select
                                name="durationUnit"
                                value={formData.durationUnit}
                                onChange={handleChange}
                                className="absolute right-1 top-1/2 -translate-y-1/2  rounded-md px-2 py-1 w-24 text-sm focus:ring-1 focus:ring-[#00A86B] focus:outline-none"
                            >
                                <option value="days">Days</option>
                                <option value="weeks">Weeks</option>
                                <option value="months">Months</option>
                            </select>
                        </div>

                        {/* Error message under field */}
                        {(errors.duration || errors.durationUnit) && (
                            <p className="text-sm text-red-600 mt-1">
                                {errors.duration || errors.durationUnit}
                            </p>
                        )}
                    </div>




                    <SelectField
                        label="Mode"
                        name="mode"
                        value={formData.mode}
                        onChange={handleChange}
                        options={modes}
                        error={errors.mode}
                    />
                </div>

                <div className="mt-4">
                    <label className="block mb-1 font-medium">Description</label>
                    <textarea
                        rows={4}
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className={`w-full border rounded-lg px-3 py-2 focus:ring focus:outline-none ${errors.description ? "border-red-500" : "border-gray-300"
                            }`}
                        placeholder="Add description"
                    ></textarea>
                    {errors.description && (
                        <p className="text-sm text-red-600 mt-1">{errors.description}</p>
                    )}
                </div>

                {/* Buttons */}
                <div className="mt-6 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="px-8 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="px-8 py-2 bg-[#00A86B] text-white rounded-lg focus:ring-2 focus:ring-[#00A86B]"
                    >
                        Add Training
                    </button>
                </div>
            </form>
        </div>
    );
}
