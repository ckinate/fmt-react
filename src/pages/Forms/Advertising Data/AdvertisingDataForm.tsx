import { useMutation } from "@tanstack/react-query";
import { Upload } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import MultiFileUpload from "../../../components/MultiFileUpload/MultiFileUpload";


// Types
interface AdvertisingFormData {
  nameOfAdvertisement: string;
  typeOfAdvertisement: string;
  city: string;
  localGovernment: string;
  state: string;
  agency: string;
  category: string;
  approvalStatus: string;
  dateApproved: string;
  mediaUpload?: File[];
}

// Mock API function - replace with your actual API endpoint
const submitAdvertisingData = async (data: FormData): Promise<any> => {
  // Simulate API call - you can inspect the FormData here
  console.log('FormData contents:');
  for (let [key, value] of data.entries()) {
    if (value instanceof File) {
      console.log(key, `File: ${value.name} (${value.size} bytes)`);
    } else {
      console.log(key, value);
    }
  }
  
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate success or error
      if (Math.random() > 0.1) {
        resolve({ success: true, id: Date.now() });
      } else {
        reject(new Error('Submission failed'));
      }
    }, 1000);
  });
};

interface FormErrors {
  [key: string]: string;
}

const AdvertisingDataForm = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState<AdvertisingFormData>({
    nameOfAdvertisement: '',
    typeOfAdvertisement: '',
    city: '',
    localGovernment: '',
    state: '',
    agency: '',
    category: '',
    approvalStatus: 'Approved',
    dateApproved: '',
    mediaUpload: []
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  // React Query mutation for form submission
  const submitMutation = useMutation({
    mutationFn: submitAdvertisingData,
    onSuccess: (data) => {
      console.log('Form submitted successfully:', data);
      // Reset form
      setFormData({
        nameOfAdvertisement: '',
        typeOfAdvertisement: '',
        city: '',
        localGovernment: '',
        state: '',
        agency: '',
        category: '',
        approvalStatus: 'Approved',
        dateApproved: '',
        mediaUpload: []
      });
      setSelectedFiles([]);
      setErrors({});
      
      // Dispatch to Redux if needed
      // dispatch(someAction(data));
      
      alert('Data submitted successfully!');
    },
    onError: (error) => {
      console.error('Submission error:', error);
      alert('Failed to submit data. Please try again.');
    }
  });
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleFilesChange = (files: File[]) => {
    setSelectedFiles(files);
    setFormData(prev => ({
      ...prev,
      mediaUpload: files
    }));
  };

  const handleFileUploadError = (error: string) => {
    alert(error); // You can replace this with a more sophisticated error handling
  };

  const removeFile = (indexToRemove: number) => {
    const updatedFiles = selectedFiles.filter((_, index) => index !== indexToRemove);
    handleFilesChange(updatedFiles);
  };

  const getFileIcon = (file: File) => {
    // This function is no longer needed as it's handled by the reusable component
  };

  const formatFileSize = (bytes: number) => {
    // This function is no longer needed as it's handled by the reusable component
  };
  
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.nameOfAdvertisement.trim()) {
      newErrors.nameOfAdvertisement = 'Name of Advertisement is required';
    }
    
    if (!formData.typeOfAdvertisement.trim()) {
      newErrors.typeOfAdvertisement = 'Type of Advertisement is required';
    }
    
    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }
    
    if (!formData.localGovernment.trim()) {
      newErrors.localGovernment = 'Local Government is required';
    }
    
    if (!formData.state.trim()) {
      newErrors.state = 'State is required';
    }
    
    if (!formData.agency.trim()) {
      newErrors.agency = 'Agency is required';
    }
    
    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    }
    
    if (!formData.dateApproved.trim()) {
      newErrors.dateApproved = 'Date Approved is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Create FormData object for file upload
    const submitData = new FormData();
    
    // Add all form fields to FormData
    Object.entries(formData).forEach(([key, value]) => {
      if (key === 'mediaUpload' && Array.isArray(value)) {
        // Append each file with a unique key
        value.forEach((file, index) => {
          submitData.append(`mediaUpload_${index}`, file);
        });
        // Also append the total count
        submitData.append('mediaUploadCount', value.length.toString());
      } else if (key !== 'mediaUpload') {
        // Add all other form fields as strings
        submitData.append(key, value as string);
      }
    });

    console.log('Submitting FormData with the following fields:');
    for (let [key, value] of submitData.entries()) {
      if (value instanceof File) {
        console.log(`${key}: File - ${value.name} (${value.size} bytes)`);
      } else {
        console.log(`${key}: ${value}`);
      }
    }

    submitMutation.mutate(submitData);
  };
  
  const handleClear = () => {
    setFormData({
      nameOfAdvertisement: '',
      typeOfAdvertisement: '',
      city: '',
      localGovernment: '',
      state: '',
      agency: '',
      category: '',
      approvalStatus: 'Approved',
      dateApproved: '',
      mediaUpload: []
    });
    setSelectedFiles([]);
    setErrors({});
  };

  return (
    <div className="flex-1 bg-white p-6 rounded-r-xl border border-[#E4E7EC]">
      <h2 className="text-xl font-semibold text-gray-800">Advertising Data</h2>
      <div className="flex flex-col items-end">
        <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500">
          <Upload className="h-4 w-4" />
          Import
        </button>
        <span className="text-xs text-gray-500 mt-1">Supports .xlsx, .csv, .xlx</span>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Name of Advertisement */}
          <div>
            <label htmlFor="nameOfAdvertisement" className="block text-sm font-medium text-gray-700 mb-1">
              Name Of Advertisement *
            </label>
            <input
              type="text"
              id="nameOfAdvertisement"
              name="nameOfAdvertisement"
              value={formData.nameOfAdvertisement}
              onChange={handleInputChange}
              placeholder="Enter name of advertisement"
              className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.nameOfAdvertisement ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.nameOfAdvertisement && (
              <p className="text-red-500 text-xs mt-1">{errors.nameOfAdvertisement}</p>
            )}
          </div>

          {/* Type of Advertisement */}
          <div>
            <label htmlFor="typeOfAdvertisement" className="block text-sm font-medium text-gray-700 mb-1">
              Type Of Advertisement *
            </label>
            <select
              id="typeOfAdvertisement"
              name="typeOfAdvertisement"
              value={formData.typeOfAdvertisement}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.typeOfAdvertisement ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select type of advertisement</option>
              <option value="Billboard">Billboard</option>
              <option value="Digital Display">Digital Display</option>
              <option value="Banner">Banner</option>
              <option value="Poster">Poster</option>
              <option value="Signage">Signage</option>
              <option value="Other">Other</option>
            </select>
            {errors.typeOfAdvertisement && (
              <p className="text-red-500 text-xs mt-1">{errors.typeOfAdvertisement}</p>
            )}
          </div>

          {/* City */}
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
              City *
            </label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              placeholder="Select city"
              className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.city ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.city && (
              <p className="text-red-500 text-xs mt-1">{errors.city}</p>
            )}
          </div>

          {/* Local Government */}
          <div>
            <label htmlFor="localGovernment" className="block text-sm font-medium text-gray-700 mb-1">
              Local Government *
            </label>
            <select
              id="localGovernment"
              name="localGovernment"
              value={formData.localGovernment}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.localGovernment ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select local government</option>
              <option value="Ikeja">Ikeja</option>
              <option value="Victoria Island">Victoria Island</option>
              <option value="Lagos Island">Lagos Island</option>
              <option value="Surulere">Surulere</option>
              <option value="Yaba">Yaba</option>
              <option value="Other">Other</option>
            </select>
            {errors.localGovernment && (
              <p className="text-red-500 text-xs mt-1">{errors.localGovernment}</p>
            )}
          </div>
          
          {/* State */}
          <div>
            <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">
              State *
            </label>
            <select
              id="state"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.state ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select state</option>
              <option value="Lagos">Lagos</option>
              <option value="Abuja">Abuja</option>
              <option value="Kano">Kano</option>
              <option value="Rivers">Rivers</option>
              <option value="Oyo">Oyo</option>
              <option value="Other">Other</option>
            </select>
            {errors.state && (
              <p className="text-red-500 text-xs mt-1">{errors.state}</p>
            )}
          </div>
          
          {/* Agency */}
          <div>
            <label htmlFor="agency" className="block text-sm font-medium text-gray-700 mb-1">
              Agency *
            </label>
            <input
              type="text"
              id="agency"
              name="agency"
              value={formData.agency}
              onChange={handleInputChange}
              placeholder="Enter agency name"
              className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.agency ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.agency && (
              <p className="text-red-500 text-xs mt-1">{errors.agency}</p>
            )}
          </div>
          
          {/* Category */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
              Category *
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.category ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select Category</option>
              <option value="Commercial">Commercial</option>
              <option value="Political">Political</option>
              <option value="Educational">Educational</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Other">Other</option>
            </select>
            {errors.category && (
              <p className="text-red-500 text-xs mt-1">{errors.category}</p>
            )}
          </div>
          
          {/* Approval Status */}
          <div>
            <label htmlFor="approvalStatus" className="block text-sm font-medium text-gray-700 mb-1">
              Approval Status *
            </label>
            <select
              id="approvalStatus"
              name="approvalStatus"
              value={formData.approvalStatus}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
            >
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
              <option value="Under Review">Under Review</option>
            </select>
          </div>

          {/* Date Approved */}
          <div>
            <label htmlFor="dateApproved" className="block text-sm font-medium text-gray-700 mb-1">
              Date Approved *
            </label>
            <input
              type="date"
              id="dateApproved"
              name="dateApproved"
              value={formData.dateApproved}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.dateApproved ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.dateApproved && (
              <p className="text-red-500 text-xs mt-1">{errors.dateApproved}</p>
            )}
          </div>
        </div>
        
        {/* Media Upload - Using Reusable Component */}
        <MultiFileUpload
          files={selectedFiles}
          onFilesChange={handleFilesChange}
          label="Media Upload"
          accept="image/*,video/*,.pdf"
          multiple={true}
          maxFiles={10}
          maxFileSize={10 * 1024 * 1024} // 10MB
          required={false}
          error={errors.mediaUpload}
          onError={handleFileUploadError}
          dragText="Drag & drop advertisement media here, or click to browse"
          supportedFormatsText="Supported formats: JPG, PNG, GIF, MP4, MOV, PDF"
          onFileRemove={(file, index) => {
            console.log(`Removed file: ${file.name} at index ${index}`);
          }}
        />

        {/* Submit Buttons */}
        <div className="flex justify-end space-x-3 mt-8">
          <button
            type="button"
            onClick={handleClear}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Clear
          </button>
          
          <button
            type="submit"
            disabled={submitMutation.isPending}
            className={`px-6 py-2 rounded-md text-sm font-medium text-white transition-colors ${
              submitMutation.isPending
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500'
            }`}
          >
            {submitMutation.isPending ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </span>
            ) : (
              'Submit'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdvertisingDataForm;