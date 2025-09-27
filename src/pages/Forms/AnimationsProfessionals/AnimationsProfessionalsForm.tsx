import { ChevronDown, ChevronRight, Plus, Upload, X } from "lucide-react";
import { useState } from "react";

interface Qualification {
  id: string;
  qualification: string;
}

interface FormData {
  // Demographic Information
  fullName: string;
  gender: string;
  ageRange: string;
  maritalStatus: string;
  state: string;
  city: string;
  localGovernment: string;
  
  // Industry Involvement
  annualIncome: string;
  employmentStatus: string;
  employmentType: string;
  businessOwnerStatus: string;
  pensionAccountOwnership: string;
  taxType: string;
  professionalAssociation: string;
  
  // Skills and Experience
  role: string;
  skillSet: string;
  yearsOfExperience: string;
  qualifications: Qualification[];
  
  // Contact Information
  emailAddress: string;
  phoneNumber: string;
  
  // Social Media
  linkedinPage: string;
  instagramPage: string;
  twitterPage: string;
  facebookPage: string;
  
  // Upload
  professionalPicture: File | null;
}

const AnimationsProfessionalsForm = () => {

    const [expandedSections, setExpandedSections] = useState<string[]>([]);
    const [isDragOver, setIsDragOver] = useState(false);
    
      const [formData, setFormData] = useState<FormData>({
    fullName: '',
    gender: '',
    ageRange: '',
    maritalStatus: '',
    state: '',
    city: '',
    localGovernment: '',
    annualIncome: '',
    employmentStatus: '',
    employmentType: '',
    businessOwnerStatus: '',
    pensionAccountOwnership: '',
    taxType: '',
    professionalAssociation: '',
    role: '',
    skillSet: '',
    yearsOfExperience: '',
    qualifications: [{ id: '1', qualification: '' }],
    emailAddress: '',
    phoneNumber: '',
    linkedinPage: '',
    instagramPage: '',
    twitterPage: '',
    facebookPage: '',
    professionalPicture: null,
      });
    
    const toggleSection = (sectionName: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionName)
        ? prev.filter(s => s !== sectionName)
        : [...prev, sectionName]
    );
    };
    const isSectionExpanded = (sectionName: string) => {
    return expandedSections.includes(sectionName);
  };

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    };
    
      const addQualification = () => {
    const newQualification: Qualification = {
      id: Date.now().toString(),
      qualification: ''
    };
    setFormData(prev => ({
      ...prev,
      qualifications: [...prev.qualifications, newQualification]
    }));
    };
    
     const updateQualification = (id: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      qualifications: prev.qualifications.map(q => 
        q.id === id ? { ...q, qualification: value } : q
      )
    }));
    };

     const removeQualification = (id: string) => {
    // Prevent removing the last qualification
    if (formData.qualifications.length <= 1) {
      return;
    }
    
    setFormData(prev => ({
      ...prev,
      qualifications: prev.qualifications.filter(q => q.id !== id)
    }));
    };
    

     const validateFile = (file: File): boolean => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    if (!allowedTypes.includes(file.type)) {
      alert('Please select a valid file type (.jpg, .png, .pdf)');
      return false;
    }
    
    if (file.size > maxSize) {
      alert('File size must be less than 5MB');
      return false;
    }
    
    return true;
  };
    
   const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && validateFile(file)) {
      updateFormData('professionalPicture', file);
    }
    };

     const removeSelectedFile = () => {
    updateFormData('professionalPicture', null);
  };
    
      // Drag and Drop handlers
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
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (validateFile(file)) {
        updateFormData('professionalPicture', file);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically dispatch to Redux and use React Query for API call
    console.log('Form Data:', formData);
    alert('Form submitted! Check console for data.');
    // Example: dispatch(submitAnimationProfessionalForm(formData));
    };
     const SectionHeader = ({ title, sectionKey }: { title: string; sectionKey: string }) => (
    <div 
      className={`flex items-center justify-between p-4 cursor-pointer transition-colors  ${isSectionExpanded(sectionKey) ? 'bg-gray-100' : ''} hover:bg-gray-50`}
      onClick={() => toggleSection(sectionKey)}
    >
      <h3 className="text-sm font-medium text-gray-900">{title}</h3>
      {isSectionExpanded(sectionKey) ? (
        <ChevronDown className="h-5 w-5 text-gray-400" />
      ) : (
        <ChevronRight className="h-5 w-5 text-gray-400" />
      )}
    </div>
    );
    
     const InputField = ({ 
    label, 
    name, 
    type = "text", 
    placeholder, 
    value, 
    onChange,
    required = false 
  }: {
    label: string;
    name: string;
    type?: string;
    placeholder?: string;
    value: string;
    onChange: (value: string) => void;
    required?: boolean;
  }) => (
    <div className="space-y-1">
      <label className="text-xs font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
      />
    </div>
  );

  const SelectField = ({ 
    label, 
    name, 
    options, 
    placeholder, 
    value, 
    onChange,
    required = false 
  }: {
    label: string;
    name: string;
    options: string[];
    placeholder?: string;
    value: string;
    onChange: (value: string) => void;
    required?: boolean;
  }) => (
    <div className="space-y-1">
      <label className="text-xs font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
      >
        <option value="">{placeholder || `Select ${label.toLowerCase()}`}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
    );
    const handleClear = () => {
        
    }
  return (
      <div className="flex-1 bg-white p-6 rounded-r-xl  border border-[#E4E7EC]">
          <h2 className="text-xl font-semibold text-gray-800"> Animations Professionals</h2>
           <div className="flex flex-col items-end">
                <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"> <Upload className="h-4 w-4" />  Import</button>
                                          <span className="text-xs text-gray-500 mt-1">Supports .xlsx, .csv, .xlx</span>
          </div>

          <div className="space-y-4 mt-5">
              
                 {/* Demographic Information Section */}
          <div className="border border-gray-200 rounded-lg">
            <SectionHeader title="Demographic Information" sectionKey="demographic" />
            {isSectionExpanded('demographic') && (
              <div className="p-4 border-t border-gray-200 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <InputField
                    label="Full Name"
                    name="fullName"
                    placeholder="Enter professional full name"
                    value={formData.fullName}
                    onChange={(value) => updateFormData('fullName', value)}
                    required
                  />
                  <SelectField
                    label="Gender"
                    name="gender"
                    options={['Male', 'Female', 'Other']}
                    placeholder="Select gender"
                    value={formData.gender}
                    onChange={(value) => updateFormData('gender', value)}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <SelectField
                    label="Age Range"
                    name="ageRange"
                    options={['18-25', '26-35', '36-45', '46-55', '56-65', '65+']}
                    placeholder="Select age range"
                    value={formData.ageRange}
                    onChange={(value) => updateFormData('ageRange', value)}
                    required
                  />
                  <SelectField
                    label="Marital Status"
                    name="maritalStatus"
                    options={['Single', 'Married', 'Divorced', 'Widowed']}
                    placeholder="Select marital status"
                    value={formData.maritalStatus}
                    onChange={(value) => updateFormData('maritalStatus', value)}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <SelectField
                    label="State"
                    name="state"
                    options={['Lagos', 'Abuja', 'Kano', 'Rivers', 'Oyo']}
                    placeholder="Select state"
                    value={formData.state}
                    onChange={(value) => updateFormData('state', value)}
                    required
                  />
                  <InputField
                    label="City"
                    name="city"
                    placeholder="Enter city"
                    value={formData.city}
                    onChange={(value) => updateFormData('city', value)}
                    required
                  />
                </div>
                <SelectField
                  label="Local Government"
                  name="localGovernment"
                  options={['Local Gov 1', 'Local Gov 2', 'Local Gov 3']}
                  placeholder="Select local government"
                  value={formData.localGovernment}
                  onChange={(value) => updateFormData('localGovernment', value)}
                  required
                />
              </div>
            )}
              </div>

                {/* Industry Involvement Section */}
          <div className="border border-gray-200 rounded-lg">
            <SectionHeader title="Industry Involvement" sectionKey="industry" />
            {isSectionExpanded('industry') && (
              <div className="p-4 border-t border-gray-200 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <SelectField
                    label="Annual Income"
                    name="annualIncome"
                    options={['Below ₦500k', '₦500k - ₦1M', '₦1M - ₦5M', '₦5M - ₦10M', 'Above ₦10M']}
                    placeholder="Select annual income"
                    value={formData.annualIncome}
                    onChange={(value) => updateFormData('annualIncome', value)}
                    required
                  />
                  <SelectField
                    label="Employment Status"
                    name="employmentStatus"
                    options={['Employed', 'Self-employed', 'Unemployed', 'Student']}
                    placeholder="Select employment status"
                    value={formData.employmentStatus}
                    onChange={(value) => updateFormData('employmentStatus', value)}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <SelectField
                    label="Employment Type"
                    name="employmentType"
                    options={['Full-time', 'Part-time', 'Contract', 'Freelance']}
                    placeholder="Select employment type"
                    value={formData.employmentType}
                    onChange={(value) => updateFormData('employmentType', value)}
                  />
                  <SelectField
                    label="Business Owner Status"
                    name="businessOwnerStatus"
                    options={['Yes', 'No']}
                    placeholder="Select status"
                    value={formData.businessOwnerStatus}
                    onChange={(value) => updateFormData('businessOwnerStatus', value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <SelectField
                    label="Pension Account Ownership"
                    name="pensionAccountOwnership"
                    options={['Yes', 'No']}
                    placeholder="Select status"
                    value={formData.pensionAccountOwnership}
                    onChange={(value) => updateFormData('pensionAccountOwnership', value)}
                  />
                  <SelectField
                    label="Tax Type"
                    name="taxType"
                    options={['PAYE', 'Self Assessment', 'Corporate Tax', 'None']}
                    placeholder="Select tax type"
                    value={formData.taxType}
                    onChange={(value) => updateFormData('taxType', value)}
                  />
                </div>
                <SelectField
                  label="Professional Associations"
                  name="professionalAssociation"
                  options={['Association 1', 'Association 2', 'Association 3', 'None']}
                  placeholder="Select professional association"
                  value={formData.professionalAssociation}
                  onChange={(value) => updateFormData('professionalAssociation', value)}
                />
              </div>
            )}
              </div>
              
               {/* Skills and Experience Section */}
                 <div className="border border-gray-200 rounded-lg">
            <SectionHeader title="Skills and Experience" sectionKey="skills" />
            {isSectionExpanded('skills') && (
              <div className="p-4 border-t border-gray-200 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <InputField
                    label="Role"
                    name="role"
                    placeholder="Enter professional role"
                    value={formData.role}
                    onChange={(value) => updateFormData('role', value)}
                    required
                  />
                  <SelectField
                    label="Skill Set"
                    name="skillSet"
                    options={['2D Animation', '3D Animation', 'Motion Graphics', 'VFX', 'Character Design']}
                    placeholder="Select skill set"
                    value={formData.skillSet}
                    onChange={(value) => updateFormData('skillSet', value)}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <InputField
                    label="Years of Experience"
                    name="yearsOfExperience"
                    placeholder="Enter years of experience"
                    value={formData.yearsOfExperience}
                    onChange={(value) => updateFormData('yearsOfExperience', value)}
                    required
                  />
                  <div></div>
                </div>
                
                <div>
                  <label className="text-xs font-medium text-gray-700 block mb-2">
                    Qualifications <span className="text-red-500">*</span>
                  </label>
                  <div className="space-y-2">
                    {formData.qualifications.map((qual) => (
                      <div key={qual.id} className="flex items-center space-x-2">
                        <input
                          type="text"
                          placeholder="Enter qualification"
                          value={qual.qualification}
                          onChange={(e) => updateQualification(qual.id, e.target.value)}
                          className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                        {formData.qualifications.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeQualification(qual.id)}
                            className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
                            title="Remove qualification"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addQualification}
                      className="flex items-center space-x-1 text-green-600 hover:text-green-700 text-sm font-medium"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add Another Qualification</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
              
                {/* Contact Information Section */}
          <div className="border border-gray-200 rounded-lg">
            <SectionHeader title="Contact Information" sectionKey="contact" />
            {isSectionExpanded('contact') && (
              <div className="p-4 border-t border-gray-200 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <InputField
                    label="Email Address"
                    name="emailAddress"
                    type="email"
                    placeholder="Enter email address"
                    value={formData.emailAddress}
                    onChange={(value) => updateFormData('emailAddress', value)}
                    required
                  />
                  <InputField
                    label="Phone Number"
                    name="phoneNumber"
                    type="tel"
                    placeholder="Enter phone number"
                    value={formData.phoneNumber}
                    onChange={(value) => updateFormData('phoneNumber', value)}
                  />
                </div>
              </div>
            )}
              </div>
              
                 {/* Social Media Section */}
          <div className="border border-gray-200 rounded-lg">
            <SectionHeader title="Social Media" sectionKey="social" />
            {isSectionExpanded('social') && (
              <div className="p-4 border-t border-gray-200 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <InputField
                    label="LinkedIn Page"
                    name="linkedinPage"
                    placeholder="Enter LinkedIn link"
                    value={formData.linkedinPage}
                    onChange={(value) => updateFormData('linkedinPage', value)}
                  />
                  <InputField
                    label="Instagram Page"
                    name="instagramPage"
                    placeholder="Enter Instagram link"
                    value={formData.instagramPage}
                    onChange={(value) => updateFormData('instagramPage', value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <InputField
                    label="Twitter Page"
                    name="twitterPage"
                    placeholder="Enter Twitter link"
                    value={formData.twitterPage}
                    onChange={(value) => updateFormData('twitterPage', value)}
                  />
                  <InputField
                    label="Facebook Page"
                    name="facebookPage"
                    placeholder="Enter Facebook link"
                    value={formData.facebookPage}
                    onChange={(value) => updateFormData('facebookPage', value)}
                  />
                </div>
              </div>
            )}
              </div>
              
               {/* Upload Professional's Picture Section */}
                 <div className="border border-gray-200 rounded-lg">
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-900 mb-4">Upload Professional's Picture</h3>
              <div 
                className={`border-2 border-dashed rounded-lg p-6 text-center transition-all ${
                  isDragOver 
                    ? 'border-green-400 bg-green-50' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <Upload className={`mx-auto h-8 w-8 mb-2 ${isDragOver ? 'text-green-500' : 'text-gray-400'}`} />
                <div className="text-sm text-gray-600 mb-2">
                  <span className="font-medium text-green-600 hover:text-green-500 cursor-pointer">
                    {isDragOver ? 'Drop your file here' : 'Drop your file(s)'}
                  </span>{' '}
                  {!isDragOver && (
                    <>
                      or{' '}
                      <label className="font-medium text-green-600 hover:text-green-500 cursor-pointer">
                        Browse
                        <input
                          type="file"
                          className="sr-only"
                          accept="image/jpeg,image/jpg,image/png,application/pdf"
                          onChange={handleFileUpload}
                        />
                      </label>
                    </>
                  )}
                </div>
                <p className="text-xs text-gray-500">Support: .jpg, .png, .pdf (Max 5MB)</p>
                {formData.professionalPicture && (
                  <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-md">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="text-xs text-green-700 font-medium">
                          ✓ Selected: {formData.professionalPicture.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          ({(formData.professionalPicture.size / 1024 / 1024).toFixed(2)} MB)
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={removeSelectedFile}
                        className="p-1 text-red-500 hover:text-red-700 hover:bg-red-100 rounded-md transition-colors"
                        title="Remove selected file"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
              
                {/* Submit Button */}
              <div className="flex justify-end space-x-4 pt-4">
                  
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
              className="px-6 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
            >
              Submit
            </button>
          </div>
              

              
           </div>


     </div>
  )
}

export default AnimationsProfessionalsForm