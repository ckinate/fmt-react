
import { Bell, CheckCircle, Clock, FileText, Plus, Users } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import type { RootState } from "../../../store";

// Types for API responses
interface TilesData {
  usersCount: number;
  totalSubmission: number;
  totalSubmissionIncrease: number;
  approvedSubmission: number;
  approvedSubmissionIncrease: number;
  declinedSubmission: number;
  declinedSubmissionIncrease: number;
  pendingSubmission: number;
  pendingSubmissionIncrease: number;
}

interface TilesResponse {
  message: string;
  isError: boolean;
  data: {
    tiles: TilesData;
  };
  statusCode: number;
}

interface MonthlyData {
  count: number;
  monthInteger: number;
  month: string;
}

interface MonthlyDataResponse {
  message: string | null;
  isError: boolean;
  data: MonthlyData[];
  statusCode: number;
}

// API functions
const fetchDashboardTiles = async (month: number, year: number): Promise<TilesResponse> => {
  const response = await axios.get(`https://localhost:7255/api/Dashboard/tiles?month=${month}&year=${year}`);
  return response.data;
};

const fetchUsersByYear = async (year: number): Promise<MonthlyDataResponse> => {
  const response = await axios.get(`https://localhost:7255/api/Dashboard/usersByMonth?year=${year}`);
  return response.data;
};

const fetchSubmissionsByYear = async (year: number): Promise<MonthlyDataResponse> => {
  const response = await axios.get(`https://localhost:7255/api/Dashboard/totalSubmissionByMonth?year=${year}`);
  return response.data;
};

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
  isLoading?: boolean;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, change, changeType, icon, subtitle, isLoading }) => {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
      {/* First row: icon + title */}
      <div className="flex items-center space-x-3">
        <div className=" py-1 bg-gray-50 rounded-lg">
          {icon}
        </div>
        <p className="text-sm font-medium text-[#667185] font-poppins">{title}</p>
      </div>

      {/* Second row: value */}
      {isLoading ? (
        <div className="h-8 bg-gray-200 rounded animate-pulse mt-4"></div>
      ) : (
        <p className="text-2xl font-bold text-gray-900 mt-4 font-poppins">{value}</p>
      )}

      {/* Optional subtitle */}
      {subtitle && <p className="text-xs text-gray-500 font-poppins">{subtitle}</p>}

      {/* Change percentage */}
      {change && !isLoading && (
        <div className="mt-2">
          <span
            className={`text-sm font-medium font-poppins ${
              changeType === "increase"
                ? "text-green-600"
                : changeType === "decrease"
                ? "text-red-600"
                : "text-gray-600"
            }`}
          >
            {change}
          </span>
          <span className="text-sm text-gray-500 font-poppins"> compared to last month</span>
        </div>
      )}
    </div>
  );
};

const AdminDashboard = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const navigate = useNavigate();
  
  // Get current date
  const currentDate = new Date();
  const [selectedYear, setSelectedYear] = useState(currentDate.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(currentDate.getMonth() + 1); // getMonth() returns 0-11

  // React Query hooks
  // For cards and pie chart - use current month and year, but update when filters change
  const { data: tilesData, isLoading: tilesLoading, error: tilesError } = useQuery({
    queryKey: ['dashboardTiles', selectedMonth, selectedYear],
    queryFn: () => fetchDashboardTiles(selectedMonth, selectedYear),
  });

  // For line and bar charts - fetch all months for the selected year
  const { data: usersData, isLoading: usersLoading } = useQuery({
    queryKey: ['usersByYear', selectedYear],
    queryFn: () => fetchUsersByYear(selectedYear),
  });

  const { data: submissionsData, isLoading: submissionsLoading } = useQuery({
    queryKey: ['submissionsByYear', selectedYear],
    queryFn: () => fetchSubmissionsByYear(selectedYear),
  });

  // Helper function to format percentage change
  const formatPercentageChange = (value: number): { text: string; type: 'increase' | 'decrease' | 'neutral' } => {
    if (value > 0) return { text: `+${value}%`, type: 'increase' };
    if (value < 0) return { text: `${value}%`, type: 'decrease' };
    return { text: `${value}%`, type: 'neutral' };
  };

  // Transform API data for charts
  const transformedUserData = usersData?.data?.map(item => ({
    month: item.month.substring(0, 3), // Convert "August" to "Aug"
    users: item.count
  })) || [];

  const transformedSubmissionData = submissionsData?.data?.map(item => ({
    month: item.month.substring(0, 3),
    submissions: item.count
  })) || [];

  // Calculate approval data from tiles
  const approvalData = tilesData?.data?.tiles ? [
    { name: 'Approved Data', value: tilesData.data.tiles.approvedSubmission, color: '#009C35' },
    { name: 'Pending Approval', value: tilesData.data.tiles.pendingSubmission, color: '#E6F7EB' },
    { name: 'Declined', value: tilesData.data.tiles.declinedSubmission, color: '#007929' }
  ] : [];

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const year = parseInt(e.target.value);
    if (!isNaN(year)) {
      setSelectedYear(year);
    }
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const month = parseInt(e.target.value);
    if (!isNaN(month)) {
      setSelectedMonth(month);
    }
  };

  // Generate year options (current year and 2 years back)
  const yearOptions = [];
  for (let i = 0; i < 3; i++) {
    yearOptions.push(currentDate.getFullYear() - i);
  }

  const months = [
    { value: 1, name: 'January' },
    { value: 2, name: 'February' },
    { value: 3, name: 'March' },
    { value: 4, name: 'April' },
    { value: 5, name: 'May' },
    { value: 6, name: 'June' },
    { value: 7, name: 'July' },
    { value: 8, name: 'August' },
    { value: 9, name: 'September' },
    { value: 10, name: 'October' },
    { value: 11, name: 'November' },
    { value: 12, name: 'December' }
  ];

  if (tilesError) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-red-600 mb-2">Error Loading Dashboard</h2>
          <p className="text-gray-600">Failed to load dashboard data. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 font-poppins">Welcome back, {user?.name}</h1>
          </div>
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => navigate("/dashboard/forms")} 
              className="px-4 py-2 bg-success text-white text-sm font-medium rounded-lg hover:bg-green-700 font-poppins"
            >
              Submit Data
            </button>
            <button className="px-4 py-2 bg-success text-white text-sm font-medium rounded-lg hover:bg-green-700 flex items-center space-x-2 font-poppins">
              <Plus size={16} />
              <span>Add New User</span>
            </button>
          </div>
        </div>
        
        {/* Filter Section */}
        <div className="flex items-center justify-end space-x-4">
          <span className="text-sm font-medium text-gray-600 font-poppins">Filter by:</span>
          <select 
            value={selectedYear}
            onChange={handleYearChange}
            className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent font-poppins"
          >
            <option value="">Select Year</option>
            {yearOptions.map(year => (
              <option key={year} value={year}>Year {year}</option>
            ))}
          </select>
          <select 
            value={selectedMonth}
            onChange={handleMonthChange}
            className="px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent font-poppins"
          >
            <option value="">Select Month</option>
            {months.map(month => (
              <option key={month.value} value={month.value}>{month.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Users"
          value={tilesData?.data?.tiles?.usersCount || 0}
          icon={<Users size={20} className="text-blue-600" />}
          isLoading={tilesLoading}
        />
        <MetricCard
          title="Total Submissions"
          value={tilesData?.data?.tiles?.totalSubmission || 0}
          change={tilesData?.data?.tiles?.totalSubmissionIncrease ? formatPercentageChange(tilesData.data.tiles.totalSubmissionIncrease).text : undefined}
          changeType={tilesData?.data?.tiles?.totalSubmissionIncrease ? formatPercentageChange(tilesData.data.tiles.totalSubmissionIncrease).type : undefined}
          icon={<FileText size={20} className="text-purple-600" />}
          isLoading={tilesLoading}
        />
        <MetricCard
          title="Approved Submissions"
          value={tilesData?.data?.tiles?.approvedSubmission || 0}
          change={tilesData?.data?.tiles?.approvedSubmissionIncrease ? formatPercentageChange(tilesData.data.tiles.approvedSubmissionIncrease).text : undefined}
          changeType={tilesData?.data?.tiles?.approvedSubmissionIncrease ? formatPercentageChange(tilesData.data.tiles.approvedSubmissionIncrease).type : undefined}
          icon={<CheckCircle size={20} className="text-green-600" />}
          isLoading={tilesLoading}
        />
        <MetricCard
          title="Pending Approval"
          value={tilesData?.data?.tiles?.pendingSubmission || 0}
          change={tilesData?.data?.tiles?.pendingSubmissionIncrease ? formatPercentageChange(tilesData.data.tiles.pendingSubmissionIncrease).text : undefined}
          changeType={tilesData?.data?.tiles?.pendingSubmissionIncrease ? formatPercentageChange(tilesData.data.tiles.pendingSubmissionIncrease).type : undefined}
          icon={<Clock size={20} className="text-orange-600" />}
          isLoading={tilesLoading}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Total Users Chart */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-100">
          <div className="px-6 pt-4">
            <h3 className="text-lg font-semibold text-gray-900 font-poppins">Total Users</h3>
          </div>
          <div className="mt-2 h-1 bg-gray-100"></div>
          
          <div className="h-64 p-6">
            {usersLoading ? (
              <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={transformedUserData}>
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
                    stroke="#009C35" 
                    strokeWidth={3}
                    dot={false}
                    activeDot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100">
          <div className="px-6 pt-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2 font-poppins">Recent Activities</h3>
          </div>
          <div className="mt-2 h-1 bg-gray-100"></div>
        
          <div className="space-y-4 p-6">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <Bell className="h-4 w-4 text-amber-600 mt-2 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-gray-700 font-poppins">{activity.text}</p>
                  <p className="text-xs text-gray-500 mt-1 font-poppins">{activity.time}</p>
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
          <div className="px-6 pt-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2 font-poppins">Total Submissions</h3>
          </div>
          <div className="mt-2 h-1 bg-gray-100"></div>
          
          <div className="h-64 p-6">
            {submissionsLoading ? (
              <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={transformedSubmissionData}>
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
                    fill="#009C35" 
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Approval Status */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100">
          <div className="px-6 pt-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2 font-poppins">Approval Status</h3>
          </div>
          <div className="mt-2 h-1 bg-gray-100"></div>
          
          {tilesLoading ? (
            <div className="flex items-center justify-center h-40">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            </div>
          ) : (
            <>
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
                  <span className="text-sm font-medium">{tilesData?.data?.tiles?.approvedSubmission || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-[#E6F7EB] rounded-full"></div>
                    <span className="text-sm text-gray-600">Pending Approval</span>
                  </div>
                  <span className="text-sm font-medium">{tilesData?.data?.tiles?.pendingSubmission || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-[#007929] rounded-full"></div>
                    <span className="text-sm text-gray-600">Declined</span>
                  </div>
                  <span className="text-sm font-medium">{tilesData?.data?.tiles?.declinedSubmission || 0}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;