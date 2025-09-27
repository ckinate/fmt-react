import { Activity, BarChart3, BookOpen, CheckCircle, ChevronDown, ChevronRight, Database, Download, Eye, FileText, LayoutDashboard, Plus, Scale, Settings, TrendingUp, Upload, Users } from "lucide-react";
import type { UserRole } from "../../types/auth";
import type { RootState } from "../../store";
import { useSelector } from "react-redux";
import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";


interface MenuItem {
  name: string;
  path: string;
  icon: React.ReactNode;
  roles?: UserRole[];
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
 
  
    // Admin Dashboard
  {
    name: 'Dashboard',
    path: '/dashboard/admin',
    icon: <LayoutDashboard className="h-5 w-5" />,
    roles: ['admin'],
  },
  
  // Professional Dashboard
  {
    name: 'Dashboard',
    path: '/dashboard/professional',
    icon: <LayoutDashboard className="h-5 w-5" />,
    roles: ['professional'],
  },
  
  // Researcher Dashboard
  {
    name: 'Dashboard',
    path: '/dashboard/researcher',
    icon: <LayoutDashboard className="h-5 w-5" />,
    roles: ['researcher'],
  },
  
    // Admin Only Menus
   {
    name: 'Submit Data',
    path: '/dashboard/forms',
    icon: <Plus className="h-5 w-5" />,
    roles: ['admin'],
  },
  {
    name: 'User Management',
    path: '/dashboard/users',
    icon: <Users className="h-5 w-5" />,
    roles: ['admin'],
    children: [
      {
        name: 'All Users',
        path: '/dashboard/users',
        icon: <Users className="h-4 w-4" />,
        roles: ['admin'],
      },
      {
        name: 'User Roles',
        path: '/user-roles',
        icon: <Scale className="h-4 w-4" />,
        roles: ['admin'],
      },
      {
        name: 'Permissions',
        path: '/permissions',
        icon: <CheckCircle className="h-4 w-4" />,
        roles: ['admin'],
      },
    ],
  },
  {
    name: 'Data Management',
    path: '/data-management',
    icon: <Database className="h-5 w-5" />,
    roles: ['admin'],
    children: [
      {
        name: 'All Submissions',
        path: '/all-submissions',
        icon: <FileText className="h-4 w-4" />,
        roles: ['admin'],
      },
      {
        name: 'Approval Queue',
        path: '/approval-queue',
        icon: <CheckCircle className="h-4 w-4" />,
        roles: ['admin'],
      },
      {
        name: 'Data Analytics',
        path: '/data-analytics',
        icon: <BarChart3 className="h-4 w-4" />,
        roles: ['admin'],
      },
    ],
  },
  {
    name: 'Reports & Analytics',
    path: '/reports',
    icon: <TrendingUp className="h-5 w-5" />,
    roles: ['admin'],
  },
  {
    name: 'System Settings',
    path: '/system-settings',
    icon: <Settings className="h-5 w-5" />,
    roles: ['admin'],
  },

  // Professional Only Menus
 
  {
    name: 'My Submissions',
    path: '/my-submissions',
    icon: <FileText className="h-5 w-5" />,
    roles: ['professional'],
    children: [
      {
        name: 'All Submissions',
        path: '/professional/submissions',
        icon: <FileText className="h-4 w-4" />,
        roles: ['professional'],
      },
      {
        name: 'Approved',
        path: '/professional/approved',
        icon: <CheckCircle className="h-4 w-4" />,
        roles: ['professional'],
      },
      {
        name: 'Pending Review',
        path: '/professional/pending',
        icon: <Activity className="h-4 w-4" />,
        roles: ['professional'],
      },
    ],
  },
  {
    name: 'Performance Analytics',
    path: '/professional/analytics',
    icon: <BarChart3 className="h-5 w-5" />,
    roles: ['professional'],
  },

  // Researcher Only Menus
  {
    name: 'Browse Data',
    path: '/browse-data',
    icon: <Database className="h-5 w-5" />,
    roles: ['researcher'],
    children: [
      {
        name: 'Available Datasets',
        path: '/researcher/datasets',
        icon: <Database className="h-4 w-4" />,
        roles: ['researcher'],
      },
      {
        name: 'Clinical Trials',
        path: '/researcher/clinical-trials',
        icon: <FileText className="h-4 w-4" />,
        roles: ['researcher'],
      },
      {
        name: 'Patient Records',
        path: '/researcher/patient-records',
        icon: <Users className="h-4 w-4" />,
        roles: ['researcher'],
      },
    ],
  },
  {
    name: 'My Projects',
    path: '/my-projects',
    icon: <BookOpen className="h-5 w-5" />,
    roles: ['researcher'],
  },
  {
    name: 'Data Requests',
    path: '/data-requests',
    icon: <Eye className="h-5 w-5" />,
    roles: ['researcher'],
  },
  {
    name: 'Downloads',
    path: '/downloads',
    icon: <Download className="h-5 w-5" />,
    roles: ['researcher'],
  },
  {
    name: 'Research Analytics',
    path: '/researcher/analytics',
    icon: <BarChart3 className="h-5 w-5" />,
    roles: ['researcher'],
  },

  // Admin & Professional Shared Menus
  {
    name: 'Data Insights',
    path: '/data-insights',
    icon: <TrendingUp className="h-5 w-5" />,
    roles: ['admin', 'professional'],
  },

  // All Roles - Common Settings
  {
    name: 'Profile Settings',
    path: '/profile',
    icon: <Settings className="h-5 w-5" />,
    roles: ['admin', 'professional', 'researcher'],
  },
];

const Sidebar = () => {

    const { user } = useSelector((state: RootState) => state.auth);
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  const hasRoleAccess = (allowedRoles?: UserRole[]): boolean => {
    if (!allowedRoles || allowedRoles.length === 0) return true;
    if (!user?.role) return false;
    return allowedRoles.includes(user.role);
  };

  const isActiveParent = (item: MenuItem): boolean => {
    if (item.children) {
      return item.children.some(child => location.pathname === child.path);
    }
    return location.pathname === item.path;
  };

  const toggleMenu = (menuName: string) => {
    setExpandedMenus(prev => 
      prev.includes(menuName) 
        ? prev.filter(name => name !== menuName)
        : [...prev, menuName]
    );
  };

  const isMenuExpanded = (menuName: string): boolean => {
    return expandedMenus.includes(menuName);
    };
    
     // Auto-expand menu if any of its children are active
  const shouldAutoExpand = (item: MenuItem): boolean => {
    if (!item.children) return false;
    return item.children.some(child => location.pathname === child.path);
  };

  // Effect to auto-expand parent menu when child is active
  useEffect(() => {
    menuItems.forEach(item => {
      if (shouldAutoExpand(item) && !isMenuExpanded(item.name)) {
        setExpandedMenus(prev => [...prev, item.name]);
      }
    });
  }, [location.pathname]);
    

     const renderMenuItem = (item: MenuItem, level = 0) => {
    if (!hasRoleAccess(item.roles)) {
      return null;
    }

    const isActive = location.pathname === item.path;
    const isParentActive = isActiveParent(item);
    const isExpanded = isMenuExpanded(item.name);

    if (item.children) {
      const visibleChildren = item.children.filter(child => hasRoleAccess(child.roles));
      
      // Don't render parent if no children are visible
      if (visibleChildren.length === 0) {
        return null;
      }

      return (
        <div key={item.name} className="space-y-1">
          <button
            onClick={() => toggleMenu(item.name)}
            className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              isParentActive
                ? 'bg-green-100 text-green-800'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            }`}
            style={{ paddingLeft: `${12 + level * 16}px` }}
          >
            {item.icon}
            <span className="ml-3 flex-1 text-left">{item.name}</span>
            {isExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>
          
          {isExpanded && (
            <div className="space-y-1 overflow-hidden">
              {visibleChildren.map(child => renderMenuItem(child, level + 1))}
            </div>
          )}
        </div>
      );
    }

    return (
      <NavLink
        key={item.name}
        to={item.path}
        className={({ isActive }) =>
          `flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
            isActive
              ? 'bg-green-100 text-green-800'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
          }`
        }
        style={{ paddingLeft: `${12 + level * 16}px` }}
      >
        {item.icon}
        <span className="ml-3">{item.name}</span>
      </NavLink>
    );
    };
    
     // Get role-specific branding
  const getRoleBranding = () => {
    switch (user?.role) {
      case 'admin':
        return {
          title: 'Admin Portal',
          subtitle: 'Admin Panel',
          color: 'bg-red-600',
          initial: 'A'
        };
      case 'professional':
        return {
          title: 'Professional Portal',
          subtitle: 'Professional',
          color: 'bg-blue-600',
          initial: 'P'
        };
      case 'researcher':
        return {
          title: 'Research Portal',
          subtitle: 'Researcher',
          color: 'bg-purple-600',
          initial: 'R'
        };
      default:
        return {
          title: 'Research Portal',
          subtitle: 'Portal',
          color: 'bg-green-600',
          initial: 'R'
        };
    }
  };

  const branding = getRoleBranding();
    
    
  return (
     <div className="w-64 bg-white shadow-sm border-r border-gray-200 h-full overflow-y-auto">
      <div className="p-4">
        <div className="flex flex-col space-y-3 mb-8">
          <div className="flex items-center space-x-3">
            <div className={`h-8 w-8 ${branding.color} rounded-lg flex items-center justify-center`}>
              <span className="text-white font-bold text-sm">{branding.initial}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-semibold text-gray-900">{branding.title}</span>
              <span className="text-xs text-gray-500 uppercase tracking-wide">{branding.subtitle}</span>
            </div>
          </div>
          
          {user && (
            <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
              <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-gray-600">
                  {user.name?.charAt(0)?.toUpperCase()}
                </span>
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <span className="text-sm font-medium text-gray-900 truncate">{user.name}</span>
                <span className="text-xs text-gray-500 capitalize">{user.role}</span>
              </div>
            </div>
          )}
        </div>
        
        <nav className="space-y-1">
          {menuItems.map(item => renderMenuItem(item))}
        </nav>
      </div>
    </div>
  )
}

export default Sidebar