import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Sidebar from "./app/sidebar/Sidebar";
import Header from "./app/header/Header";

// Features
import Dashboard from "./Features/Dashboard/Dashboard";
import CompanyData from "./Features/Companies/CompanyData";
import AddCompany from "./Features/Companies/AddCompany";
import DepartmentData from "./Features/Departments/DepartmentData";
import AddDepartment from "./Features/Departments/AddDepartment";
import UserData from "./Features/User-Management/UserData";
import AddUser from "./Features/User-Management/AddUser";
import RoleData from "./Features/Role & Management/RoleData";
import Traning from "./Features/Tranning/Traning";
import AddTrainingForm from "./Features/Tranning/AddTraining";
import SelectCompany from "./ui/SelectCompany";

const App = () => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <Router>
      <div className="flex flex-col h-screen bg-gray-100">
        {/* Sidebar + Header */}
        <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />
        <Header isOpen={isOpen} />

        {/* Main Content */}
        <main
          className={`flex-1 ${
            isOpen ? "ml-64" : "ml-0"
          } transition-all duration-300 ease-in-out lg:ml-64`}
        >
          <Routes>
            {/* Dashboard */}
            <Route path="/" element={<Dashboard />} />

            {/* Companies */}
            <Route path="/companies" element={<CompanyData />} />
            <Route path="/companies/add" element={<AddCompany />} />

            {/* Departments */}
            <Route path="/departments" element={<DepartmentData />} />
            <Route path="/departments/add" element={<AddDepartment />} />

            {/* Users */}
            <Route path="/users" element={<UserData />} />
            <Route path="/users/add" element={<AddUser />} />

            {/* Roles */}
            <Route path="/roles" element={<RoleData />} />

            {/* Training */}
            <Route path="/training" element={<Traning />} />
            <Route path="/training/add" element={<AddTrainingForm />} />

            <Route path="/selectCompany" element={<SelectCompany />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
