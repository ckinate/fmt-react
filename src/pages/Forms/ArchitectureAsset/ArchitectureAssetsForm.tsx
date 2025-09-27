import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Upload } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";


// Types
interface ArchitectureAssetData {
  name: string;
  type: string;
  architect: string;
  coArchitect: string;
  mediaFiles: File[];
}

interface FormErrors {
  name?: string;
  type?: string;
  architect?: string;
  mediaFiles?: string;
}

  const architectureTypes = [
    'Residential',
    'Commercial',
    'Industrial',
    'Institutional',
    'Mixed-Use',
    'Landscape',
    'Urban Planning',
    'Interior Design',
    'Historic Preservation',
    'Sustainable Design'
  ];

// Mock API function - replace with your actual API call
const submitArchitectureAsset = async (data: FormData): Promise<any> => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, id: Date.now() });
    }, 1000);
  });
};

const ArchitectureAssetsForm = () => {

     const [formData, setFormData] = useState<ArchitectureAssetData>({
    name: '',
    type: '',
    architect: '',
    coArchitect: '',
    mediaFiles: []
     });
    
     const [errors, setErrors] = useState<FormErrors>({});
  const [dragActive, setDragActive] = useState(false);
  
  const queryClient = useQueryClient();
    const dispatch = useDispatch();
    
      // React Query mutation
  const mutation = useMutation({
    mutationFn: submitArchitectureAsset,
    onSuccess: (data) => {
      console.log('Success:', data);
      // Invalidate and refetch relevant queries
      queryClient.invalidateQueries({ queryKey: ['architecture-assets'] });
      
      // Reset form
      setFormData({
        name: '',
        type: '',
        architect: '',
        coArchitect: '',
        mediaFiles: []
      });
      setErrors({});
      
      // You can dispatch Redux actions here if needed
      // dispatch(someAction(data));
    },
    onError: (error) => {
      console.error('Error:', error);
      // Handle error state
    }
  });
    
     const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.type) {
      newErrors.type = 'Type is required';
    }

    if (!formData.architect.trim()) {
      newErrors.architect = 'Architect is required';
    }

    if (formData.mediaFiles.length === 0) {
      newErrors.mediaFiles = 'At least one media file is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
    };
    
     const handleInputChange = (field: keyof ArchitectureAssetData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
    };
    
      const handleFileUpload = (files: FileList | null) => {
    if (!files) return;
    
    const fileArray = Array.from(files);
    const validFiles = fileArray.filter(file => {
      const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
      return validTypes.includes(file.type) && file.size <= 10 * 1024 * 1024; // 10MB limit
    });

    setFormData(prev => ({
      ...prev,
      mediaFiles: [...prev.mediaFiles, ...validFiles]
    }));

    if (errors.mediaFiles) {
      setErrors(prev => ({
        ...prev,
        mediaFiles: undefined
      }));
    }
    };
    
     const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      mediaFiles: prev.mediaFiles.filter((_, i) => i !== index)
    }));
    };
    
      const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
    };
    

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    // Create FormData for file upload
    const submitData = new FormData();
    submitData.append('name', formData.name);
    submitData.append('type', formData.type);
    submitData.append('architect', formData.architect);
    submitData.append('coArchitect', formData.coArchitect);
    
    formData.mediaFiles.forEach((file, index) => {
      submitData.append(`mediaFiles`, file);
    });

    mutation.mutate(submitData);
    };
    
     const handleClear = () => {
    setFormData({
      name: '',
      type: '',
      architect: '',
      coArchitect: '',
      mediaFiles: []
    });
    setErrors({});
  };
  return (
      <div className="flex-1 bg-white p-6 rounded-r-xl  border border-[#E4E7EC]">
                   <h2 className="text-xl font-semibold text-gray-800"> Architecture Assets</h2>
             <div className="flex flex-col items-end">
                          <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"> <Upload className="h-4 w-4" />  Import</button>
                            <span className="text-xs text-gray-500 mt-1">Supports .xlsx, .csv, .xlx</span>
          </div>
          
          <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Field */}
                  
                   <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Name *
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter name"
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                  </div>
                  
                   {/* Type Field */}
          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
              Type *
            </label>
            <select
              id="type"
              value={formData.type}
              onChange={(e) => handleInputChange('type', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.type ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Enter architecture type</option>
              {architectureTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.type && <p className="mt-1 text-sm text-red-600">{errors.type}</p>}
                  </div>
                  
                   {/* Architect Field */}
          <div>
            <label htmlFor="architect" className="block text-sm font-medium text-gray-700 mb-1">
              Architect *
            </label>
            <input
              type="text"
              id="architect"
              value={formData.architect}
              onChange={(e) => handleInputChange('architect', e.target.value)}
              placeholder="Enter architect name"
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.architect ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.architect && <p className="mt-1 text-sm text-red-600">{errors.architect}</p>}
                  </div>
                  
                    {/* Co-Architect Field */}
          <div>
            <label htmlFor="coArchitect" className="block text-sm font-medium text-gray-700 mb-1">
              Co-Architect
            </label>
            <input
              type="text"
              id="coArchitect"
              value={formData.coArchitect}
              onChange={(e) => handleInputChange('coArchitect', e.target.value)}
              placeholder="Enter co-architect name"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            />
          </div>
              </div>

                {/* Media Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Media Upload *
          </label>
          <div
            className={`relative border-2 border-dashed rounded-lg p-6 transition-colors ${
              dragActive
                ? 'border-green-400 bg-green-50'
                : errors.mediaFiles
                ? 'border-red-300 bg-red-50'
                : 'border-gray-300 bg-gray-50'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <div className="text-center">
              <div className="mx-auto w-12 h-12 text-gray-400 mb-4">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <div className="text-sm text-gray-600 mb-2">
                <span className="font-medium text-green-600 hover:text-green-500 cursor-pointer">
                  Drop your file(s) or Browse
                </span>
              </div>
              <p className="text-xs text-gray-500">Support: .jpg, .png, .pdf</p>
            </div>
            <input
              type="file"
              multiple
              accept=".jpg,.jpeg,.png,.pdf"
              onChange={(e) => handleFileUpload(e.target.files)}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </div>
          
          {errors.mediaFiles && <p className="mt-1 text-sm text-red-600">{errors.mediaFiles}</p>}

          {/* File List */}
          {formData.mediaFiles.length > 0 && (
            <div className="mt-4 space-y-2">
              {formData.mediaFiles.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-green-100 rounded-md flex items-center justify-center">
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{file.name}</p>
                      <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
              </div>
              
                {/* Form Actions */}
        <div className="flex justify-end space-x-4 pt-4">
          <button
            type="button"
            onClick={handleClear}
            disabled={mutation.isPending}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-gray-500 disabled:opacity-50"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={mutation.isPending}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 flex items-center space-x-2"
          >
            {mutation.isPending && (
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            )}
            <span>{mutation.isPending ? 'Submitting...' : 'Submit'}</span>
          </button>
        </div>
              
          </div>
          

          
      </div>
  )
}

export default ArchitectureAssetsForm