import { useMemo, useState } from "react";
import type { User, UserFormData } from "../../../types/User";
import { Download, Edit2, Plus, Power, Search, Trash2 } from "lucide-react";
import { Modal } from "../../../components/ReUsableModal/Modal";
import { UserForm } from "./UserForm";



// Sample data - replace with your actual data source
const sampleUsers: User[] = [
  {
    id: '12345',
    fullName: 'Michael Jones',
    email: 'michaeljones@gmail.com',
    registrationDate: '2025-01-15',
    role: 'Data Entry Officer',
    isActive: true
  },
  {
    id: '12369',
    fullName: 'Josephine Thomson',
    email: 'jthomson@gmail.com',
    registrationDate: '2025-01-10',
    role: 'Data Entry Officer',
    isActive: true
  },
  {
    id: '12300',
    fullName: 'Emmanuel Gorist',
    email: 'daniskerimou@gmail.com',
    registrationDate: '2025-01-05',
    role: 'Data Entry Officer',
    isActive: false
  }
];

const Users = () => {

   const [users, setUsers] = useState<User[]>(sampleUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('All Roles');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Filter users based on search term and selected role
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRole = selectedRole === 'All Roles' || user.role === selectedRole;
      return matchesSearch && matchesRole;
    });
  }, [users, searchTerm, selectedRole]);

  // Check if all filtered users are selected
  const isAllSelected = filteredUsers.length > 0 && filteredUsers.every(user => selectedUsers.includes(user.id));
  
  // Check if some (but not all) users are selected
  const isIndeterminate = selectedUsers.length > 0 && !isAllSelected;

  const handleAddUser = async (userData: UserFormData) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser: User = {
        id: Date.now().toString(),
        ...userData,
        isActive: true
      };
      
      setUsers(prev => [...prev, newUser]);
      setIsAddModalOpen(false);
    } catch (error) {
      console.error('Error adding user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateUser = async (userData: UserFormData) => {
    if (!editingUser) return;
    
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setUsers(prev => prev.map(user => 
        user.id === editingUser.id ? { ...user, ...userData } : user
      ));
      
      setIsEditModalOpen(false);
      setEditingUser(null);
    } catch (error) {
      console.error('Error updating user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleUserStatus = async (userId: string) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setUsers(prev => prev.map(user => 
        user.id === userId ? { ...user, isActive: !user.isActive } : user
      ));
    } catch (error) {
      console.error('Error toggling user status:', error);
    }
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setIsEditModalOpen(true);
  };

  const handleExport = () => {
    // Implement CSV export logic
    console.log('Exporting users...');
  };

  const handleSelectAll = () => {
    if (isAllSelected) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(filteredUsers.map(user => user.id));
    }
  };

  const handleSelectUser = (userId: string) => {
    setSelectedUsers(prev => {
      if (prev.includes(userId)) {
        return prev.filter(id => id !== userId);
      } else {
        return [...prev, userId];
      }
    });
  };

  const handleDeactivateSelected = async () => {
    if (selectedUsers.length === 0) return;
    
    const confirmMessage = `Are you sure you want to deactivate ${selectedUsers.length} selected user${selectedUsers.length > 1 ? 's' : ''}?`;
    
    if (window.confirm(confirmMessage)) {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setUsers(prev => prev.map(user => 
          selectedUsers.includes(user.id) ? { ...user, isActive: false } : user
        ));
        
        setSelectedUsers([]);
      } catch (error) {
        console.error('Error deactivating users:', error);
      }
    }
  };

  const roles = ['All Roles', 'Professional', 'Data Entry Officer', 'Administrator', 'Manager'];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">User & Role Management</h1>
            <p className="text-gray-600 mt-1">Control who can access what by managing users and assigning roles with ease</p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <Plus size={20} />
            Add New User
          </button>
        </div>

        {/* Manage Users Section */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Manage Users</h2>
            
            {/* Search and Filter Controls */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search here..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                {roles.map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
              <button
                onClick={handleDeactivateSelected}
                disabled={selectedUsers.length === 0}
                className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-500"
              >
                <Power size={16} />
                Deactivate Selected
              </button>
              <button
                onClick={handleExport}
                className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <Download size={16} />
                Export
              </button>
            </div>

            {/* Users Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-gray-500 border-b">
                    <th className="pb-3">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          checked={isAllSelected}
                          ref={input => {
                            if (input) input.indeterminate = isIndeterminate;
                          }}
                          onChange={handleSelectAll}
                          className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
                        />
                      </div>
                    </th>
                    <th className="pb-3">User ID</th>
                    <th className="pb-3">Full Name</th>
                    <th className="pb-3">E-mail</th>
                    <th className="pb-3">Registration Date</th>
                    <th className="pb-3">Role</th>
                    <th className="pb-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="border-b border-gray-100">
                      <td className="py-4">
                        <input
                          type="checkbox"
                          checked={selectedUsers.includes(user.id)}
                          onChange={() => handleSelectUser(user.id)}
                          className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
                        />
                      </td>
                      <td className="py-4 text-sm text-gray-900">{user.id}</td>
                      <td className="py-4">
                        <span className="text-blue-600 hover:text-blue-800 cursor-pointer">
                          {user.fullName}
                        </span>
                      </td>
                      <td className="py-4 text-sm text-gray-900">{user.email}</td>
                      <td className="py-4 text-sm text-gray-900">{user.registrationDate}</td>
                      <td className="py-4 text-sm text-gray-900">{user.role}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditUser(user)}
                            className="text-blue-600 hover:text-blue-800"
                            title="Edit user"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleToggleUserStatus(user.id)}
                            className={`${user.isActive ? 'text-red-600 hover:text-red-800' : 'text-green-600 hover:text-green-800'}`}
                            title={user.isActive ? 'Deactivate user' : 'Activate user'}
                          >
                            <Power size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredUsers.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                No users found matching your criteria.
              </div>
            )}

            {/* Pagination */}
            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-gray-500">
                Page 1 of 1
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3 py-1 border border-gray-300 rounded text-gray-500 hover:bg-gray-50">
                  &lt;
                </button>
                <button className="px-3 py-1 bg-green-500 text-white rounded">
                  1
                </button>
                <button className="px-3 py-1 border border-gray-300 rounded text-gray-500 hover:bg-gray-50">
                  &gt;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add User"
        maxWidth="max-w-2xl"
      >
        <UserForm
          onSubmit={handleAddUser}
          onCancel={() => setIsAddModalOpen(false)}
          isLoading={isLoading}
        />
      </Modal>

      {/* Edit User Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingUser(null);
        }}
        title="User Details"
        maxWidth="max-w-2xl"
      >
        <UserForm
          user={editingUser || undefined}
          onSubmit={handleUpdateUser}
          onCancel={() => {
            setIsEditModalOpen(false);
            setEditingUser(null);
          }}
          isLoading={isLoading}
        />
      </Modal>
    </div>
  );
}

export default Users