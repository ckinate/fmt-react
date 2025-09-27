import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Upload } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";


// Types
interface AnimationCompanyFormData {
  companyName: string;
  specialization: string;
  services: string;
  city: string;
  localGovernment: string;
  state: string;
  phoneNumber: string;
  emailAddress: string;
  dateOpened: string;
  annualRevenue: string;
  taxType: string;
  pensionContributions: string;
  linkedinPage: string;
  instagramPage: string;
  twitterPage: string;
    facebookPage: string;
    website: string;
  mediaUpload: File | null;
}

// Mock API function - replace with your actual API call
const submitAnimationCompany = async (data: AnimationCompanyFormData): Promise<any> => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: Date.now(), ...data });
    }, 1000);
  });
};

const AnimationCompanies = () => {
      const dispatch = useDispatch();
  const queryClient = useQueryClient();
     const [formData, setFormData] = useState<AnimationCompanyFormData>({
    companyName: '',
    specialization: '',
    services: '',
    city: '',
    localGovernment: '',
    state: '',
    phoneNumber: '',
    emailAddress: '',
    dateOpened: '',
    annualRevenue: '',
    taxType: '',
    pensionContributions: '',
    linkedinPage: '',
    instagramPage: '',
    twitterPage: '',
         facebookPage: '',
     website:'',
    mediaUpload: null,
     });
    
    const [errors, setErrors] = useState<Partial<AnimationCompanyFormData>>({});
     const [isDragOver, setIsDragOver] = useState(false);
    
     // React Query mutation
  const mutation = useMutation({
    mutationFn: submitAnimationCompany,
    onSuccess: () => {
      // Invalidate and refetch relevant queries
      queryClient.invalidateQueries({ queryKey: ['animationCompanies'] });
      
      // You can dispatch Redux actions here if needed
      // dispatch(addAnimationCompany(data));
      
      // Reset form
      setFormData({
        companyName: '',
        specialization: '',
        services: '',
        city: '',
        localGovernment: '',
        state: '',
        phoneNumber: '',
        emailAddress: '',
        dateOpened: '',
        annualRevenue: '',
        taxType: '',
        pensionContributions: '',
        linkedinPage: '',
        instagramPage: '',
        twitterPage: '',
          facebookPage: '',
         website:'',
        mediaUpload: null,
      });
      setErrors({});
      
     
    },
    onError: (error) => {
      console.error('Error submitting form:', error);
    },
  });
    
     const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field
    if (errors[name as keyof AnimationCompanyFormData]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
    };
    
     const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({
      ...prev,
      mediaUpload: file
    }));
    };
    
     const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    const file = files[0];

    if (file && file.type.startsWith('image/')) {
      setFormData(prev => ({
        ...prev,
        mediaUpload: file
      }));
    } else {
      alert('Please upload only image files (jpg, jpeg, png)');
    }
  };
   const validateForm = (): boolean => {
    const newErrors: Partial<AnimationCompanyFormData> = {};

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }
    
    if (!formData.specialization) {
      newErrors.specialization = 'Specialization is required';
    }
    
    if (!formData.services) {
      newErrors.services = 'Services selection is required';
    }
    
    if (!formData.city) {
      newErrors.city = 'City is required';
    }
    
    if (!formData.state) {
      newErrors.state = 'State is required';
    }
    
    if (!formData.emailAddress.trim()) {
      newErrors.emailAddress = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.emailAddress)) {
      newErrors.emailAddress = 'Email address is invalid';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
    };
    
      const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    mutation.mutate(formData);
    };
    
    const handleClear = () => {
    setFormData({
      companyName: '',
      specialization: '',
      services: '',
      city: '',
      localGovernment: '',
      state: '',
      phoneNumber: '',
      emailAddress: '',
      dateOpened: '',
      annualRevenue: '',
      taxType: '',
      pensionContributions: '',
      linkedinPage: '',
      instagramPage: '',
      twitterPage: '',
        facebookPage: '',
       website:'',
      mediaUpload: null,
    });
    setErrors({});
  };
  return (
      <div className="flex-1 bg-white p-6 rounded-r-xl  border border-[#E4E7EC]">
          
          <h2 className="text-xl font-semibold text-gray-800"> Animations Companies</h2>
          <div className="flex flex-col items-end">
                <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"> <Upload className="h-4 w-4" />  Import</button>
                                          <span className="text-xs text-gray-500 mt-1">Supports .xlsx, .csv, .xlx</span>
          </div>
          
           <form onSubmit={handleSubmit} className="space-y-6">
        {/* Company Name and Specialization Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-1">
              Company Name *
            </label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={handleInputChange}
              placeholder="Enter company name"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.companyName ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.companyName && (
              <p className="mt-1 text-sm text-red-500">{errors.companyName}</p>
            )}
          </div>
          
          <div>
            <label htmlFor="specialization" className="block text-sm font-medium text-gray-700 mb-1">
              Specialization *
            </label>
            <select
              id="specialization"
              name="specialization"
              value={formData.specialization}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.specialization ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select specialization</option>
              <option value="2D Animation">2D Animation</option>
              <option value="3D Animation">3D Animation</option>
              <option value="Motion Graphics">Motion Graphics</option>
              <option value="Visual Effects">Visual Effects</option>
              <option value="Character Animation">Character Animation</option>
            </select>
            {errors.specialization && (
              <p className="mt-1 text-sm text-red-500">{errors.specialization}</p>
            )}
          </div>
        </div>

        {/* Services and City Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="services" className="block text-sm font-medium text-gray-700 mb-1">
              Services *
            </label>
            <select
              id="services"
              name="services"
              value={formData.services}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.services ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select services</option>
              <option value="Animation Production">Animation Production</option>
              <option value="Post-Production">Post-Production</option>
              <option value="Consultation">Consultation</option>
              <option value="Training">Training</option>
            </select>
            {errors.services && (
              <p className="mt-1 text-sm text-red-500">{errors.services}</p>
            )}
          </div>
          
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">
              City *
            </label>
            <select
              id="city"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.city ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select city</option>
              <option value="Lagos">Lagos</option>
              <option value="Abuja">Abuja</option>
              <option value="Port Harcourt">Port Harcourt</option>
              <option value="Kano">Kano</option>
              <option value="Ibadan">Ibadan</option>
            </select>
            {errors.city && (
              <p className="mt-1 text-sm text-red-500">{errors.city}</p>
            )}
          </div>
        </div>

        {/* Local Government and State Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="localGovernment" className="block text-sm font-medium text-gray-700 mb-1">
              Local Government *
            </label>
            <select
              id="localGovernment"
              name="localGovernment"
              value={formData.localGovernment}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select local government</option>
              <option value="Ikeja">Ikeja</option>
              <option value="Victoria Island">Victoria Island</option>
              <option value="Surulere">Surulere</option>
              <option value="Yaba">Yaba</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-1">
              State *
            </label>
            <select
              id="state"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.state ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select state</option>
              <option value="Lagos">Lagos</option>
              <option value="Abuja">FCT</option>
              <option value="Rivers">Rivers</option>
              <option value="Kano">Kano</option>
              <option value="Oyo">Oyo</option>
            </select>
            {errors.state && (
              <p className="mt-1 text-sm text-red-500">{errors.state}</p>
            )}
          </div>
        </div>

        {/* Phone and Email Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleInputChange}
              placeholder="Enter phone number"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label htmlFor="emailAddress" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              id="emailAddress"
              name="emailAddress"
              value={formData.emailAddress}
              onChange={handleInputChange}
              placeholder="Enter email address"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.emailAddress ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.emailAddress && (
              <p className="mt-1 text-sm text-red-500">{errors.emailAddress}</p>
            )}
          </div>
        </div>

        {/* Date Opened and Annual Revenue Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="dateOpened" className="block text-sm font-medium text-gray-700 mb-1">
              Date Opened *
            </label>
            <input
              type="date"
              id="dateOpened"
              name="dateOpened"
              value={formData.dateOpened}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label htmlFor="annualRevenue" className="block text-sm font-medium text-gray-700 mb-1">
              Annual Revenue *
            </label>
            <select
              id="annualRevenue"
              name="annualRevenue"
              value={formData.annualRevenue}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select revenue</option>
              <option value="0-1M">₦0 - ₦1M</option>
              <option value="1M-10M">₦1M - ₦10M</option>
              <option value="10M-50M">₦10M - ₦50M</option>
              <option value="50M+">₦50M+</option>
            </select>
          </div>
        </div>

        {/* Tax Type and Pension Contributions Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="taxType" className="block text-sm font-medium text-gray-700 mb-1">
              Tax Type *
            </label>
            <select
              id="taxType"
              name="taxType"
              value={formData.taxType}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select tax type</option>
              <option value="VAT">VAT</option>
              <option value="Corporate Tax">Corporate Tax</option>
              <option value="Personal Income Tax">Personal Income Tax</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="pensionContributions" className="block text-sm font-medium text-gray-700 mb-1">
              Pension Contributions *
            </label>
            <select
              id="pensionContributions"
              name="pensionContributions"
              value={formData.pensionContributions}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
          </div>
        </div>

        {/* Social Media Links Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="linkedinPage" className="block text-sm font-medium text-gray-700 mb-1">
              LinkedIn Page
            </label>
            <input
              type="url"
              id="linkedinPage"
              name="linkedinPage"
              value={formData.linkedinPage}
              onChange={handleInputChange}
              placeholder="Enter linkedin link"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label htmlFor="instagramPage" className="block text-sm font-medium text-gray-700 mb-1">
              Instagram Page
            </label>
            <input
              type="url"
              id="instagramPage"
              name="instagramPage"
              value={formData.instagramPage}
              onChange={handleInputChange}
              placeholder="Enter instagram link"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Twitter and Facebook Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="twitterPage" className="block text-sm font-medium text-gray-700 mb-1">
              Twitter Page
            </label>
            <input
              type="url"
              id="twitterPage"
              name="twitterPage"
              value={formData.twitterPage}
              onChange={handleInputChange}
              placeholder="Enter twitter link"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label htmlFor="facebookPage" className="block text-sm font-medium text-gray-700 mb-1">
              Facebook Page
            </label>
            <input
              type="url"
              id="facebookPage"
              name="facebookPage"
              value={formData.facebookPage}
              onChange={handleInputChange}
              placeholder="Enter facebook link"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            </div>
                  
              <div>
                      <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-1"> Website </label>  
                      <input
              type="url"
              id="website"
              name="website"
              value={formData.website}
              onChange={handleInputChange}
              placeholder="Enter website link"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
              </div>
                  
        </div>

        {/* Media Upload */}
        <div>
          <label htmlFor="mediaUpload" className="block text-sm font-medium text-gray-700 mb-1">
            Media Upload *
          </label>
          <div 
            className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
              isDragOver 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:border-gray-400'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="text-gray-500 mb-2">
              <svg className="mx-auto h-12 w-12" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="text-sm text-gray-600 mb-2">
              {isDragOver 
                ? 'Drop your file here' 
                : <>Drag your file(s) or <span className="text-blue-500 cursor-pointer" onClick={() => document.getElementById('mediaUpload')?.click()}>browse</span></>
              }
            </p>
            <p className="text-xs text-gray-500">Support: jpg, jpeg, png</p>
            <input
              type="file"
              id="mediaUpload"
              name="mediaUpload"
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            {!formData.mediaUpload && (
              <button
                type="button"
                onClick={() => document.getElementById('mediaUpload')?.click()}
                className="mt-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Choose File
              </button>
            )}
            {formData.mediaUpload && (
              <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-md">
                <div className="flex items-center justify-center space-x-2">
                  <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-green-700 font-medium">
                    {formData.mediaUpload.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, mediaUpload: null }))}
                    className="text-red-500 hover:text-red-700"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4 pt-4">
          <button
            type="button"
            onClick={handleClear}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Clear
          </button>
          <button
            type="submit"
            disabled={mutation.isPending}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50"
          >
            {mutation.isPending ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </form>
          
      </div>
  )
}

export default AnimationCompanies