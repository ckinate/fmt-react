import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Upload } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";


// Types
interface AgeGroupData {
  name: string;
  range: string;
}

// API function (replace with your actual API endpoint)
const submitAgeGroup = async (data: AgeGroupData): Promise<AgeGroupData> => {
  const response = await fetch('/api/age-groups', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to submit age group');
  }

  return response.json();
};

const AgeGroupForm = () => {

     const [formData, setFormData] = useState<AgeGroupData>({
    name: '',
    range: '',
  });
    const [errors, setErrors] = useState<Partial<AgeGroupData>>({});

     const dispatch = useDispatch();
    const queryClient = useQueryClient();
    
     const mutation = useMutation({
    mutationFn: submitAgeGroup,
    onSuccess: (data) => {
      // Update Redux store
     // dispatch(ageGroupActions.addAgeGroup(data));
      
      // Invalidate and refetch related queries
      queryClient.invalidateQueries({ queryKey: ['ageGroups'] });
      
      // Clear form
      handleClear();
      
     
    },
    onError: (error: Error) => {
      console.error('Submission failed:', error);
    
    },
     });
    
      const validateForm = (): boolean => {
    const newErrors: Partial<AgeGroupData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Age group name is required';
    }

    if (!formData.range.trim()) {
      newErrors.range = 'Age range is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
    };
    
     const handleInputChange = (field: keyof AgeGroupData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));

    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined,
      }));
    }
    };
    
     const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      mutation.mutate(formData);
    }
  };

  const handleClear = () => {
    setFormData({ name: '', range: '' });
    setErrors({});
  };
    

  return (
      <div className="flex-1 bg-white p-6 rounded-r-xl  border border-[#E4E7EC]">
          <h2 className="text-xl font-semibold text-gray-800">AGE GROUP</h2>
           <div className="flex flex-col items-end">
                                    
                <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"> <Upload className="h-4 w-4" />  Import</button>
                 <span className="text-xs text-gray-500 mt-1">Supports .xlsx, .csv, .xlx</span>
          </div>

          <div className="space-y-4">
                 {/* Age Group Form */}
      <form onSubmit={handleSubmit} >
        <div className=" p-4 rounded-md">
         
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Age Group Name */}
            <div>
              <label 
                htmlFor="ageGroupName" 
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Age Group Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="ageGroupName"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter age group name"
                className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200 ${
                  errors.name ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''
                }`}
                disabled={mutation.isPending}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
              )}
            </div>

            {/* Age Range */}
            <div>
              <label 
                htmlFor="ageRange" 
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Age Range <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="ageRange"
                value={formData.range}
                onChange={(e) => handleInputChange('range', e.target.value)}
                placeholder="Enter age range"
                className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200 ${
                  errors.range ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''
                }`}
                disabled={mutation.isPending}
              />
              {errors.range && (
                <p className="mt-1 text-sm text-red-600">{errors.range}</p>
              )}
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={handleClear}
            disabled={mutation.isPending}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Clear
          </button>
          <button
            type="submit"
            disabled={mutation.isPending}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {mutation.isPending && (
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            )}
            {mutation.isPending ? 'Submitting...' : 'Submit'}
          </button>
        </div>

       
      </form>
           </div>
       </div>
  )
}

export default AgeGroupForm