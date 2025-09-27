import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store";
import { logout } from "../../store/slices/authSlice";
import { Bell, LogOut, Plus, Search, Settings, User } from "lucide-react";
import { Outlet } from "react-router-dom";
import Sidebar from "../../components/SideMenu/Sidebar";


const Layout = () => {
      const { user } = useSelector((state: RootState) => state.auth);
    const dispatch = useDispatch<AppDispatch>();
     const handleLogout = () => {
    dispatch(logout());
    };
    
     // Get role-specific quick actions
  const getQuickActions = () => {
    switch (user?.role) {
      case 'admin':
        return [
          { label: 'Add New User', icon: <Plus className="h-4 w-4" />, action: () => {} },
          { label: 'System Settings', icon: <Settings className="h-4 w-4" />, action: () => {} },
        ];
      case 'professional':
        return [
          { label: 'Submit Data', icon: <Plus className="h-4 w-4" />, action: () => {} },
        ];
      case 'researcher':
        return [
          { label: 'Request Access', icon: <Plus className="h-4 w-4" />, action: () => {} },
        ];
      default:
        return [];
    }
  };

    const quickActions = getQuickActions();
    // Get role-specific header styling
  const getRoleHeaderStyle = () => {
    switch (user?.role) {
      case 'admin':
        return 'border-l-4 border-l-red-500';
      case 'professional':
        return 'border-l-4 border-l-blue-500';
      case 'researcher':
        return 'border-l-4 border-l-purple-500';
      default:
        return 'border-l-4 border-l-green-500';
    }
  };
  return (
   <div className="h-screen flex bg-gray-50">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation */}
        <header className={`bg-white shadow-sm border-b border-gray-200 ${getRoleHeaderStyle()}`}>
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              {/* Left Section - Search and Role Info */}
              <div className="flex items-center space-x-6">
                {/* Search Bar */}
                <div className="flex-1 max-w-lg">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm"
                      placeholder={`Search ${user?.role === 'admin' ? 'users, data...' : user?.role === 'professional' ? 'submissions...' : 'datasets...'}`}
                    />
                  </div>
                </div>

               
              </div>

              {/* Right Section - Quick Actions and User Menu */}
              <div className="flex items-center space-x-4">

                {/* Notifications */}
                <button className="p-2 text-gray-400 hover:text-gray-500 relative">
                  <Bell className="h-6 w-6" />
                  <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-400 ring-2 ring-white"></span>
                </button>

                {/* User Menu */}
                <div className="relative flex items-center space-x-3">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-gray-900">
                      {user?.name}
                    </p>
                    <p className="text-xs text-gray-500">{user?.role}</p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                      user?.role === 'admin' 
                        ? 'bg-red-100 text-red-600'
                        : user?.role === 'professional'
                        ? 'bg-blue-100 text-blue-600'
                        : 'bg-purple-100 text-purple-600'
                    }`}>
                      <User className="h-4 w-4" />
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <button className="p-1 text-gray-400 hover:text-gray-500">
                        <Settings className="h-4 w-4" />
                      </button>
                      <button
                        onClick={handleLogout}
                        className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                        title="Logout"
                      >
                        <LogOut className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

         
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout