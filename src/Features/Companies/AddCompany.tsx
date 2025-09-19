import React, { useState } from "react";
import InputField from "../../ui/InputField";
import SelectField from "../../ui/SelectField";

const AddCompany: React.FC = () => {
    const [formData, setFormData] = useState({
        name: "",
        shortName: "",
        phone: "",
        address: "",
        email: "",
        status: "",
        photo: "",
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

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

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const fileURL = URL.createObjectURL(e.target.files[0]);
            setFormData({ ...formData, photo: fileURL });
        }
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name) newErrors.name = "This field is required";
        if (!formData.shortName) newErrors.shortName = "This field is required";
        if (!formData.phone) newErrors.phone = "This field is required";
        if (!formData.address) newErrors.address = "This field is required";
        if (!formData.email) newErrors.email = "This field is required";
        if (!formData.status) newErrors.status = "This field is required";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        console.log("Form submitted:", formData);
    };

    const handleCancel = () => {
        setFormData({
            name: "",
            shortName: "",
            phone: "",
            address: "",
            email: "",
            status: "",
            photo: "",
        });
        setErrors({});
    };

    return (
        <div className="w-full p-5">
            {/* Breadcrumb Bar */}
            <div className="flex items-center gap-2 mb-4 text-gray-600 text-sm font-medium m-2">
                <img
                    src="../../../public/assest/Images/sidebar/company.png"
                    alt="Building"
                    className="w-5 h-5"
                />
                <span className="text-gray-500">{">"}</span>
                <span className="text-[#00A86B]">Add Company</span>
            </div>

            {/* Main Card */}
            <div className="w-full p-6 bg-white rounded-2xl shadow-lg border">
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                    Add New Company
                </h2>
                <p className="text-sm text-gray-500 mb-6">
                    Please provide the following details to add a company.
                </p>

                <form onSubmit={handleSubmit}>
                    {/* Avatar upload */}
                    <div className="mb-6 flex items-center gap-4">
                        <div className="w-20 h-20 rounded-full overflow-hidden bg-white border-2 border-dotted">
                            {formData.photo ? (
                                <img
                                    src={formData.photo}
                                    alt="Company Logo"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full text-gray-400 text-sm">
                                    <img
                                        src="../../../public/assest/Images/uploadIcon.png"
                                        alt="upload icon"
                                    />
                                </div>
                            )}
                        </div>
                        <div>
                            <label className="text-sm font-medium text-[#00A86B] cursor-pointer hover:underline">
                                Upload Photo
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handlePhotoUpload}
                                    className="hidden"
                                />
                            </label>
                            <p className="text-xs text-gray-400 mt-2">
                                This will help to recognize the company quickly.
                            </p>
                        </div>
                    </div>

                    {/* Input fields grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <InputField
                            label="Company Name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter company name"
                            error={errors.name}
                        />
                        <InputField
                            label="Short Name"
                            name="shortName"
                            value={formData.shortName}
                            onChange={handleChange}
                            placeholder="Enter short name"
                            error={errors.shortName}
                        />
                        <InputField
                            label="Phone Number"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter phone number"
                            error={errors.phone}
                        />
                        <InputField
                            label="Address"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Enter address"
                            error={errors.address}
                        />
                        <InputField
                            label="Email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter email"
                            error={errors.email}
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
                            Add Company
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddCompany;
