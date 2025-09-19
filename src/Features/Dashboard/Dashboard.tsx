
import { useState } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from "recharts";

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('year');

    const stats = [
        { title: 'Total Companies', value: '512', change: '28.4%', icon: <img src='../../../public/assest/Images/dashboard/purple.png' alt='building' width={23.33}height={21} className='object-contain'/>, period: 'Last month' },
        { title: 'Total Users', value: '3.4K', change: '28.4%', icon: <img src='../../../public/assest/Images/dashboard/green.png' alt='building' width={23.33}height={21} className='object-contain'/>, period: 'Last month' },
        { title: 'Active Departments', value: '133', change: '28.4%', icon: <img src='../../../public/assest/Images/dashboard/Icon (1).png' alt='building' width={23.33}height={21} className='object-contain'/>, period: 'Last month' },
        { title: 'Pending Requests', value: '545', change: '28.4%', icon: <img src='../../../public/assest/Images/dashboard/Icon (2).png' alt='building' width={23.33}height={21} className='object-contain'/>, period: 'Last month' },
    ];

    const activityData = [
        { day: 'Sun', percentage: 0 },
        { day: 'Mon', percentage: 0 },
        { day: 'Tue', percentage: 0 },
        { day: 'Wed', percentage: 90 },
        { day: 'Thu', percentage: 0 },
        { day: 'Fri', percentage: 0 },
        { day: 'Sat', percentage: 0 },
    ];

    const roleData = [
        { role: 'Admin', value: 40, color: '#00C4B4' },
        { role: 'Manager', value: 30, color: '#FDBA74' },
        { role: 'Staff', value: 30, color: '#EF4444' },
    ]

    return (
        <div className="p-6 min-h-screen bg-white">
            <div className="bg-gradient-to-r from-[#F1FFFC] via-[#EEFFF5] to-[#FFEBFA] p-6 rounded-lg shadow-md mb-6">
                <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
                    {/* Left Side - Welcome Note */}
                    <div className="lg:w-1/3">
                        <h2 className="text-sm text-gray-600 mb-1">Wednesday, May 14</h2>
                        <h3 className="text-2xl font-bold text-gray-800 mb-2">Good Evening, Taha</h3>
                        <p className="text-sm text-gray-500">
                            Manage companies, users, and permissions effortlessly with a secure, centralized super admin control panel.
                        </p>
                    </div>

                    {/* Right Side - Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:w-2/3">
                        {/* Card 1 */}
                        <div className="bg-white py-2 px-2.5 rounded-lg shadow flex flex-col text-left">
                            <img src="../../../public/assest/Images/sidebar/company.png" alt="building" width={20} height={18} />
                            <h4 className="text-base font-semibold text-gray-800 py-1">Add Company</h4>
                            <p className="text-sm text-gray-500">
                                Quickly onboard new companies with simple setup and configurations.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white py-2 px-2.5 rounded-lg shadow flex flex-col text-left">
                            <img src="../../../public/assest/Images/dashboard/user-plus-01.png" alt="user" width={20} height={18} />
                            <h4 className="text-base font-semibold text-gray-800 py-1">Manage Users</h4>
                            <p className="text-sm text-gray-500">
                                Control user accounts, access levels, and authentication with ease.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white py-2 px-2.5 rounded-lg shadow flex flex-col text-left">
                            <img src="../../../public/assest/Images/dashboard/icon.png" alt="user" width={20} height={18} />
                            <h4 className="text-base font-semibold text-gray-800 py-1">Assign Roles</h4>
                            <p className="text-sm text-gray-500">
                                Set custom roles and permissions for structured organizational access.
                            </p>
                        </div>
                    </div>
                </div>
            </div>



            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="bg-white p-4 rounded-lg shadow-md flex items-center justify-between"
                    >
                        {/* Left content */}
                        <div className="flex-1 text-left">
                            <h4 className="text-lg font-semibold">{stat.title}</h4>
                            <p className="text-2xl font-bold py-1">{stat.value}</p>

                            {/* Period + Change inline */}
                            <div className="flex items-center gap-2 py-1">
                                <p className="text-sm">{stat.period}</p>
                                <p className="text-sm text-green-600">{stat.change}</p>
                            </div>
                        </div>

                        {/* Right content (only icon now) */}
                        <div className="flex flex-col items-center py-6">
                            <div className="text-2xl bg-[#F4F3FF] p-3 rounded-lg">{stat.icon}</div>
                        </div>
                    </div>

                ))}
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <div className="flex justify-between mb-4">
                    <h4 className="text-lg font-semibold">User growth trend</h4>
                    <select className="border rounded p-1" value={activeTab} onChange={(e) => setActiveTab(e.target.value)}>
                        <option value="year">This Year</option>
                        <option value="month">This Month</option>
                    </select>
                </div>
                <div className="relative">
                    <svg className="w-full h-64" viewBox="0 0 500 220">
                        {/* Y-Axis labels */}
                        {[0, 2000, 4000, 6000, 8000, 10000].map((val, i) => (
                            <text
                                key={val}
                                x="0"
                                y={200 - (i * 200) / 5} // evenly distribute on Y
                                fontSize="10"
                                fill="gray"
                                textAnchor="start"
                            >
                                {val}
                            </text>
                        ))}

                        {/* X-Axis labels */}
                        {["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"].map(
                            (month, i) => (
                                <text
                                    key={month}
                                    x={30 + i * 40} // spacing across bottom
                                    y="215"
                                    fontSize="10"
                                    fill="gray"
                                    textAnchor="middle"
                                >
                                    {month}
                                </text>
                            )
                        )}

                        {/* Line Path */}
                        <path
                            d="M 10 190 L 50 150 L 100 120 L 150 100 L 200 130 L 250 90 L 300 110 L 350 80 L 400 140 L 450 100 L 490 120"
                            fill="none"
                            stroke="green"
                            strokeWidth="2"
                        />

                        {/* Highlighted Point */}
                        <circle cx="250" cy="90" r="5" fill="black" />

                        {/* Tooltip Box */}
                        <rect x="210" y="30" width="80" height="40" rx="6" fill="black" />
                        <text x="250" y="48" textAnchor="middle" fontSize="12" fill="white">
                            Active Users
                        </text>
                        <text x="250" y="62" textAnchor="middle" fontSize="14" fill="white" fontWeight="bold">
                            9,348
                        </text>
                    </svg>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Activity Percentage */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-semibold">Activity Percentage</h4>
                        <select
                            className="border rounded px-2 py-1 text-sm"
                            value="week"
                        >
                            <option value="week">This Week</option>
                            <option value="month">This Month</option>
                        </select>
                    </div>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={activityData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="day" />
                                <YAxis domain={[0, 100]} />
                                <Tooltip />
                                <Bar dataKey="percentage" fill="#10B981" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Role Categories */}
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-semibold">Role Categories</h4>
                        <select
                            className="border rounded px-2 py-1 text-sm"
                            value="week"
                        >
                            <option value="week">This Week</option>
                            <option value="month">This Month</option>
                        </select>
                    </div>
                    <div className="flex items-center justify-between">
                        {/* Role Legend */}
                        <div className="space-y-3">
                            <div className="flex items-center space-x-2 border-l-4 border-[#00C4B4] p-2">
                                <span className="w-3 h-3 rounded-full bg-[#00C4B4]"></span>
                                <span className="text-sm text-gray-600">Admin</span>
                                <span className="text-base font-semibold">40%</span>
                            </div>
                            <div className="flex items-center space-x-2 border-l-4 border-[#FDBA74] p-2">
                                <span className="w-3 h-3 rounded-full bg-[#FDBA74]"></span>
                                <span className="text-sm text-gray-600">Manager</span>
                                <span className="text-base font-semibold">30%</span>
                            </div>
                            <div className="flex items-center space-x-2 border-l-4 border-[#EF4444] p-2">
                                <span className="w-3 h-3 rounded-full bg-[#EF4444]"></span>
                                <span className="text-sm text-gray-600">Staff</span>
                                <span className="text-base font-semibold">30%</span>
                            </div>
                        </div>

                        {/* Donut Chart */}
                        <div className="w-40 h-40 relative">
                            <ResponsiveContainer>
                                <PieChart>
                                    <Pie
                                        data={roleData}
                                        dataKey="value"
                                        innerRadius={50}
                                        outerRadius={70}
                                        paddingAngle={3}
                                    >
                                        {roleData.map((entry, i) => (
                                            <Cell key={`cell-${i}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex items-center justify-center text-lg font-bold">
                                100%
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Dashboard;