import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../store";
import { useNavigate } from "react-router-dom";

import {  Bell, Calendar, CheckCircle, Clock, FileText,  Filter,  Plus,  Users } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';



// Sample data for charts
const userActivityData = [
  { month: 'Jan', users: 320 },
  { month: 'Feb', users: 340 },
  { month: 'Mar', users: 360 },
  { month: 'Apr', users: 380 },
  { month: 'May', users: 400 },
  { month: 'Jun', users: 420 },
  { month: 'Jul', users: 450 },
  { month: 'Aug', users: 480 },
  { month: 'Sep', users: 520 },
  { month: 'Oct', users: 380 },
  { month: 'Nov', users: 580 },
  { month: 'Dec', users: 620 }
];

const submissionData = [
  { month: 'Jan', submissions: 350 },
  { month: 'Feb', submissions: 480 },
  { month: 'Mar', submissions: 620 },
  { month: 'Apr', submissions: 580 },
  { month: 'May', submissions: 650 },
  { month: 'Jun', submissions: 690 },
  { month: 'Jul', submissions: 720 },
  { month: 'Aug', submissions: 780 },
  { month: 'Sep', submissions: 650 },
  { month: 'Oct', submissions: 720 },
  { month: 'Nov', submissions: 680 },
  { month: 'Dec', submissions: 620 }
];

const approvalData = [
  { name: 'Approved Data', value: 70, color: '#10b981' },
  { name: 'Pending Approval', value: 30, color: '#f59e0b' },
  { name: 'Rejected', value: 10, color: '#ef4444' }
];

const recentActivities = [
  {
    id: 1,
    text: "New air campaign request from XYZ Agency pending approval.",
    time: "1 hr ago",
    type: "pending"
  },
  {
    id: 2,
    text: "Tourist site data pending approval",
    time: "1 hr ago",
    type: "pending"
  },
  {
    id: 3,
    text: "Tourist site data pending approval",
    time: "2 hr ago",
    type: "pending"
  },
  {
    id: 4,
    text: "Tourist site data pending approval",
    time: "3 hr ago",
    type: "pending"
  }
];

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'increase' | 'decrease' | 'neutral';
  icon: React.ReactNode;
  subtitle?: string;
}


const MetricCard: React.FC<MetricCardProps> = ({ title, value, change, changeType, icon, subtitle }) => {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
      {/* First row: icon + title */}
      <div className="flex items-center space-x-3">
        <div className=" py-1 bg-gray-50 rounded-lg">
          {icon}
        </div>
        <p className="text-sm font-medium text-gray-600">{title}</p>
      </div>

      {/* Second row: value */}
      <p className="text-2xl font-bold text-gray-900 mt-4 ">{value}</p>

      {/* Optional subtitle */}
      {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}

      {/* Change percentage */}
      {change && (
        <div className="mt-2">
          <span
            className={`text-sm font-medium ${
              changeType === "increase"
                ? "text-green-600"
                : changeType === "decrease"
                ? "text-red-600"
                : "text-gray-600"
            }`}
          >
            {change}
          </span>
          <span className="text-sm text-gray-500"> compared to last month</span>
        </div>
      )}
    </div>
  );
};
const AdminDashboard = () => {

     const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
 
    
    
  
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
                      <h1 className="text-2xl font-bold text-gray-900">Welcome back, { user?.name}</h1>
          </div>
          <div className="flex items-center space-x-3">
            <button onClick={()=>{navigate("/dashboard/forms")}} className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700">
              Submit Data
            </button>
            <button className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 flex items-center space-x-2">
              <Plus size={16} />
              <span>Add New User</span>
            </button>
          </div>
        </div>
        
        {/* Filter Section */}
        <div className="flex items-center justify-end space-x-4">
          <span className="text-sm font-medium text-gray-600">Filter by:</span>
          <select className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent">
            <option>Select View</option>
            <option>Monthly View</option>
            <option>Weekly View</option>
            <option>Daily View</option>
          </select>
          <select className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent">
            <option>Select Month</option>
            <option>January</option>
            <option>February</option>
            <option>March</option>
            <option>April</option>
            <option>May</option>
            <option>June</option>
            <option>July</option>
            <option>August</option>
            <option>September</option>
            <option>October</option>
            <option>November</option>
            <option>December</option>
          </select>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Users"
          value="45"
          change="+12%"
          changeType="increase"
          icon={<Users size={20} className="text-blue-600" />}
        />
        <MetricCard
          title="Total Submissions"
          value="4,500"
          change="+8.2%"
          changeType="increase"
          icon={<FileText size={20} className="text-purple-600" />}
        />
        <MetricCard
          title="Approved Submissions"
          value="3,980"
          change="+15.3%"
          changeType="increase"
          icon={<CheckCircle size={20} className="text-green-600" />}
        />
        <MetricCard
          title="Pending Approval"
          value="120"
          change="-2.4%"
          changeType="decrease"
          icon={<Clock size={20} className="text-orange-600" />}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Total Users Chart */}   
         <div className="lg:col-span-2 rounded-lg shadow-sm bg-white border border-gray-100">
  
  {/* Header with full-width divider */}
  <div className="px-6 pt-4">
    <h3 className="text-lg font-semibold text-gray-900">Total Users</h3>
  </div>
  <div className="mt-4 h-1 bg-gray-100 "></div> {/* full width divider */}

  <div className="p-6 h-64">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={userActivityData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis 
          dataKey="month" 
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#6b7280' }}
        />
        <YAxis 
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 12, fill: '#6b7280' }}
        />
        <Line 
          type="monotone" 
          dataKey="users" 
          stroke="#10b981" 
          strokeWidth={3}
          dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
          activeDot={{ r: 6, fill: '#10b981' }}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
</div>


        {/* Recent Activities */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-100">
                  <div className="px-6 pt-4">  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3></div>
                  <div className="mt-4 h-1 bg-gray-100 "></div> {/* full width divider */}
        
          <div className="space-y-4 p-6 ">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                    {/* <div className="w-2 h-2 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div> */}
                     <Bell className="h-4 w-4 text-amber-600 mt-2 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-gray-700">{activity.text}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Total Submissions Chart */}
              <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-100">
                  <div className="px-6 pt-4"> <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Submissions</h3></div>
                   <div className="mt-2 h-1 bg-gray-100 "></div> {/* full width divider */}
         
          <div className="h-64 p-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={submissionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#6b7280' }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#6b7280' }}
                />
                <Bar 
                  dataKey="submissions" 
                  fill="#10b981" 
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Approval Status */}
              <div className="bg-white rounded-lg  shadow-sm border border-gray-100">
                  <div className="px-6 pt-4"> <h3 className="text-lg font-semibold text-gray-900 mb-2">Approval Status</h3></div>
                  <div className="mt-2 h-1 bg-gray-100 "></div> {/* full width divider */}
         
          <div className="flex items-center justify-center mb-6 mt-2">
            <div className="relative w-40 h-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={approvalData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {approvalData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="space-y-2 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Approved Data</span>
              </div>
              <span className="text-sm font-medium">70</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Pending Approval</span>
              </div>
              <span className="text-sm font-medium">30</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Rejected</span>
              </div>
              <span className="text-sm font-medium">10</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard