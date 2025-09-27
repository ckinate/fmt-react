import React, { useState, useEffect, useMemo } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { Edit, Trash2, Plus, ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';

// Types
interface EmploymentType {
  id?: number;
  name: string;
  dateCreated?: string;
}

interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

type SortField = 'name' | 'dateCreated';
type SortDirection = 'asc' | 'desc' | null;

interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

// API Functions
const employmentTypeApi = {
  getAll: async (): Promise<EmploymentType[]> => {
    const response = await fetch('https://localhost:7255/employment/types');
    if (!response.ok) throw new Error('Failed to fetch employment types');
    const result: ApiResponse<EmploymentType[]> = await response.json();
    return result.data;
  },

  create: async (data: Omit<EmploymentType, 'id' | 'dateCreated'>): Promise<EmploymentType> => {
    const response = await fetch('https://localhost:7255/employment/types', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create employment type');
    const result: ApiResponse<EmploymentType> = await response.json();
    return result.data;
  },

  update: async ({ id, ...data }: EmploymentType): Promise<EmploymentType> => {
    const response = await fetch(`https://localhost:7255/employment/types/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update employment type');
    const result: ApiResponse<EmploymentType> = await response.json();
    return result.data;
  },

  delete: async (id: number): Promise<void> => {
    const response = await fetch(`https://localhost:7255/employment/types/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete employment type');
  },
};

const EmploymentTypeForm: React.FC = () => {
  const [formData, setFormData] = useState<EmploymentType>({ name: '' });
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [sortConfig, setSortConfig] = useState<SortConfig>({ field: 'name', direction: null });
  
  const queryClient = useQueryClient();
  const dispatch = useDispatch();

  // Fetch employment types
  const { data: employmentTypes = [], isLoading, error } = useQuery({
    queryKey: ['employmentTypes'],
    queryFn: employmentTypeApi.getAll,
  });

  // Sorting functionality
  const handleSort = (field: SortField) => {
    setSortConfig(prevConfig => {
      if (prevConfig.field !== field) {
        return { field, direction: 'asc' };
      }
      
      switch (prevConfig.direction) {
        case null:
          return { field, direction: 'asc' };
        case 'asc':
          return { field, direction: 'desc' };
        case 'desc':
          return { field, direction: null };
        default:
          return { field, direction: 'asc' };
      }
    });
  };

  const getSortIcon = (field: SortField) => {
    if (sortConfig.field !== field || sortConfig.direction === null) {
      return <ChevronsUpDown className="w-4 h-4 text-gray-400" />;
    }
    return sortConfig.direction === 'asc' ? 
      <ChevronUp className="w-4 h-4 text-gray-600" /> : 
      <ChevronDown className="w-4 h-4 text-gray-600" />;
  };

  // Sorted data
  const sortedEmploymentTypes = useMemo(() => {
    if (sortConfig.direction === null) {
      return employmentTypes;
    }

    const sorted = [...employmentTypes].sort((a, b) => {
      let aValue: string | number;
      let bValue: string | number;

      if (sortConfig.field === 'name') {
        aValue = a.name.toLowerCase();
        bValue = b.name.toLowerCase();
      } else if (sortConfig.field === 'dateCreated') {
        aValue = new Date(a.dateCreated || '').getTime();
        bValue = new Date(b.dateCreated || '').getTime();
      } else {
        return 0;
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });

    return sorted;
  }, [employmentTypes, sortConfig]);

  // Create mutation
  const createMutation = useMutation({
    mutationFn: employmentTypeApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employmentTypes'] });
      setFormData({ name: '' });
      // You can dispatch a success action here if needed
      // dispatch(showSuccessMessage('Employment type created successfully'));
    },
    onError: (error) => {
      console.error('Create error:', error);
      // dispatch(showErrorMessage('Failed to create employment type'));
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: employmentTypeApi.update,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employmentTypes'] });
      setFormData({ name: '' });
      setIsEditing(false);
      setEditingId(null);
      // dispatch(showSuccessMessage('Employment type updated successfully'));
    },
    onError: (error) => {
      console.error('Update error:', error);
      // dispatch(showErrorMessage('Failed to update employment type'));
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: employmentTypeApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employmentTypes'] });
      // dispatch(showSuccessMessage('Employment type deleted successfully'));
    },
    onError: (error) => {
      console.error('Delete error:', error);
      // dispatch(showErrorMessage('Failed to delete employment type'));
    },
  });

  const handleSubmit = (e: React.FormEvent | React.KeyboardEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      alert('Please enter an employment type name');
      return;
    }

    if (isEditing && editingId) {
      updateMutation.mutate({ ...formData, id: editingId });
    } else {
      createMutation.mutate({ name: formData.name });
    }
  };

  const handleEdit = (employmentType: EmploymentType) => {
    setFormData({ name: employmentType.name });
    setEditingId(employmentType.id || null);
    setIsEditing(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this employment type?')) {
      deleteMutation.mutate(id);
    }
  };

  const handleClear = () => {
    setFormData({ name: '' });
    setIsEditing(false);
    setEditingId(null);
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          Error loading employment types: {error.message}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Submit Data</h2>
        <p className="text-gray-600">Fill out the form and submit your data</p>
      </div>

      {/* Form */}
      <div className="bg-gray-50 rounded-lg p-6 mb-6">
        <div className="mb-4">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Employment Type</h3>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="employmentType" className="block text-sm font-medium text-gray-700 mb-2">
                Employment Type *
              </label>
              <input
                id="employmentType"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter name of employment type"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSubmit(e);
                  }
                }}
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleClear}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={createMutation.isPending || updateMutation.isPending}
                className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {(createMutation.isPending || updateMutation.isPending) ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Plus className="w-4 h-4" />
                )}
                {isEditing ? 'Update' : 'Submit'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-800">Employment Type</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <button
                    onClick={() => handleSort('name')}
                    className="flex items-center gap-1 hover:text-gray-700 focus:outline-none group"
                  >
                    <span>Employment Type</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                      {getSortIcon('name')}
                    </span>
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <button
                    onClick={() => handleSort('dateCreated')}
                    className="flex items-center gap-1 hover:text-gray-700 focus:outline-none group"
                  >
                    <span>Date Created</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                      {getSortIcon('dateCreated')}
                    </span>
                  </button>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {isLoading ? (
                <tr>
                  <td colSpan={3} className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center">
                      <div className="w-6 h-6 border-2 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                      <span className="ml-2">Loading...</span>
                    </div>
                  </td>
                </tr>
              ) : employmentTypes.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-4 text-center text-gray-500">
                    No employment types found
                  </td>
                </tr>
              ) : (
                sortedEmploymentTypes.map((type) => (
                  <tr key={type.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {type.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(type.dateCreated)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(type)}
                          className="text-blue-600 hover:text-blue-800 p-1"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => type.id && handleDelete(type.id)}
                          disabled={deleteMutation.isPending}
                          className="text-red-600 hover:text-red-800 p-1 disabled:opacity-50"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Status Messages */}
      {createMutation.isError && (
        <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          Failed to create employment type. Please try again.
        </div>
      )}
      {updateMutation.isError && (
        <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          Failed to update employment type. Please try again.
        </div>
      )}
      {deleteMutation.isError && (
        <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          Failed to delete employment type. Please try again.
        </div>
      )}
    </div>
  );
};

export default EmploymentTypeForm;