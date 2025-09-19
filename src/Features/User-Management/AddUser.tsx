import React, { useState } from "react";
import InputField from "../../ui/InputField";
import SelectField from "../../ui/SelectField";
import UserCard from "../../ui/UserCard";

const AddUser: React.FC = () => {
  const [formData, setFormData] = useState({
    department: "",
    photo: "",
    name: "",
    designation: "",
    email: "",
    phone: "",
    username: "",
    role: "",
    password: "",
    status: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const departments = [
    { label: "UX Design", value: "uxdesign" },
    { label: "HR", value: "hr" },
    { label: "IT", value: "it" },
    { label: "Finance", value: "finance" },
  ];

  const roles = [
    { label: "Admin", value: "admin" },
    { label: "Manager", value: "manager" },
    { label: "Employee", value: "employee" },
  ];

  const statuses = [
    { label: "Active", value: "active" },
    { label: "Inactive", value: "inactive" },
    { label: "Paused", value: "paused" },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors((prev) => ({ ...prev, [e.target.name]: "" })); // clear error while typing
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const fileURL = URL.createObjectURL(e.target.files[0]);
      setFormData({ ...formData, photo: fileURL });
      setErrors((prev) => ({ ...prev, photo: "" }));
    }
  };

  const handleGeneratePassword = () => {
    const newPassword = Math.random().toString(36).slice(-10); // simple generator
    setFormData({ ...formData, password: newPassword });
    setErrors((prev) => ({ ...prev, password: "" }));
  };

  // ✅ Validation function
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.department) newErrors.department = "Department is required";
    if (!formData.photo) newErrors.photo = "Photo is required";
    if (!formData.name) newErrors.name = "User name is required";
    if (!formData.designation) newErrors.designation = "Designation is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.phone) newErrors.phone = "Phone number is required";
    if (!formData.username) newErrors.username = "Username is required";
    if (!formData.role) newErrors.role = "Role is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (!formData.status) newErrors.status = "Status is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // true if no errors
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return; // stop submit if invalid
    console.log("Form submitted:", formData);
  };

  const handleCancel = () => {
    setFormData({
      department: "",
      photo: "",
      name: "",
      designation: "",
      email: "",
      phone: "",
      username: "",
      role: "",
      password: "",
      status: "",
    });
    setErrors({});
  };

  return (
    <div className="w-full p-6 bg-white rounded-2xl shadow-lg border">
      {/* Header */}
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Add New User</h2>
          <p className="text-sm text-gray-500">
            Please provide the following details to add user.
          </p>
        </div>

        {/* Select Department in header */}
        <div className="mt-3 md:mt-0 w-full md:w-1/3">
          <SelectField
            name="department"
            value={formData.department}
            onChange={handleChange}
            options={departments}
            error={errors.department}
          />
        </div>
      </div>

      <UserCard
        name={formData.name || "John Doe"}
        email={formData.email || "johndoe@example.com"}
        photo={formData.photo}
        onEdit={() => console.log("Edit user")}
        onDelete={() => console.log("Delete user")}
      />


      {/* Form */}

      <form onSubmit={handleSubmit} className="border p-8 rounded-md">

        {/* Avatar upload */}
        <div className="mb-6 flex items-center gap-4">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-white border-2 border-dotted">
            {formData.photo ? (
              <img
                src={formData.photo}
                alt="User Avatar"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-400 text-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 h-8 mb-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6.75a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a8.25 8.25 0 1115 0v.75H4.5v-.75z"
                  />
                </svg>
                Upload Pic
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
            {errors.photo && (
              <p className="text-xs text-red-500 mt-1">{errors.photo}</p>
            )}
            <p className="text-xs text-gray-400 mt-2">
              This will help to recognize company quickly.
            </p>
          </div>
        </div>

        {/* User Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField
            label="User Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter full name"
            error={errors.name}
          />
          <InputField
            label="User Designation"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            placeholder="Enter designation"
            error={errors.designation}
          />
          <InputField
            label="Email Address"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
            error={errors.email}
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
            label="User Name (For Login)"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter username"
            error={errors.username}
          />
          <SelectField
            label="Role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            options={roles}
            error={errors.role}
          />
          {/* Password with generate button */}
          <div className="relative">
            <InputField
              label="Password"
              type="text"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter or generate password"
              error={errors.password}
            />
            <button
              type="button"
              onClick={handleGeneratePassword}
              className="absolute right-3 top-9 flex items-center gap-1 px-2 py-1 text-xs bg-white border-l-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-3 h-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Generate
            </button>
          </div>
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
        <div className="mt-6 flex flex-col gap-4">
          {/* Add Another User on Top */}
          <button
            type="button"
            className="flex items-center gap-1 text-[#00A86B] font-medium hover:underline self-start"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add Another User
          </button>

          {/* Previous + Save buttons below */}
          <div className="flex justify-between">
            <button
              type="button"
              onClick={handleCancel}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100"
            >
              Previous
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-[#00A86B] text-white rounded-lg focus:ring-2 focus:ring-[#00A86B]"
            >
              Save
            </button>
          </div>
        </div>


      </form>
    </div>
  );
};

export default AddUser;