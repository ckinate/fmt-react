import { useQuery } from "@tanstack/react-query";
import { DROPDOWN_OPTIONS } from "../../constant/SignupDropdownList";
import type { SignUpFormProps } from "../../types/SignUpFormData";
import { ApiSelectField, CheckboxField, InputField, PasswordField, SelectField, TextAreaField } from "./InputField";
import ProgressIndicator from "./ProgressIndicator";
import QualificationsField from "./QualificationsField";
import { fetchAccountTypes, fetchCitiesByState, fetchCompanyTypes, fetchCountries, fetchGeopoliticalZones, fetchLocalGovernmentsByState, fetchProfessionalRoles, fetchPurposes, fetchSkillOptions, fetchStates } from "../../services/apiServices";
import { getRoleName } from "./DataConversion";
import React from "react";
import type { LookUp } from "../../types/LookUp";


// const StepOne: React.FC<SignUpFormProps & { onNext: () => void }> = ({ formData, updateFormData, errors, onNext }) => (
//   <div className="space-y-6">
//     <div className="text-center">
//       <h2 className="text-2xl font-semibold text-gray-800 mb-2">Choose Your Role</h2>
//       <p className="text-gray-600 mb-6">Who would you like to sign up as?</p>
//       <ProgressIndicator currentStep={1} totalSteps={formData.role === 'Professional Body' ? 2 : 3} />
//     </div>
    
//     <div className="max-w-md mx-auto space-y-6">
//       <SelectField
//         label="Select Role"
//         value={formData.role}
//         onChange={(value) => updateFormData('role', value)}
//         options={DROPDOWN_OPTIONS.roles}
//         placeholder="Select your role"
//         required
//         error={errors.role}
//       />
      
//       <div className="flex justify-center">
//         <button
//           onClick={onNext}
//           disabled={!formData.role}
//           className={`w-full px-6 py-3 rounded-lg font-medium transition-colors ${
//             !formData.role
//               ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
//               : 'bg-green-600 text-white hover:bg-green-700'
//           }`}
//         >
//           Next
//         </button>
//       </div>
      
//       <div className="text-center">
//         <p className="text-sm text-gray-600">
//           Already have an account? <span className="text-green-600 cursor-pointer hover:underline">Sign In</span>
//         </p>
//       </div>
//     </div>
//   </div>
// );

const StepOne: React.FC<SignUpFormProps & { onNext: () => void }> = ({ formData, updateFormData, errors, onNext }) => {
  const { data: accountTypes = [], isLoading } = useQuery({
    queryKey: ['accountTypes'],
    queryFn: fetchAccountTypes,
  });

  const isProfessionalBody = getRoleName(formData.role, accountTypes) === 'Professional Body';

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Choose Your Role</h2>
        <p className="text-gray-600 mb-6">Who would you like to sign up as?</p>
        <ProgressIndicator currentStep={1} totalSteps={isProfessionalBody ? 2 : 3} />
      </div>
      
      <div className="max-w-md mx-auto space-y-6">
        <ApiSelectField<LookUp>
          label="Select Role"
          value={formData.role}
          onChange={(value) => updateFormData('role', value)}
          options={accountTypes}
          placeholder="Select your role"
          required
          error={errors.role}
          isLoading={isLoading}
           valueKey="id"
           labelKey="name"
        />
        
        <div className="flex justify-center">
          <button
            onClick={onNext}
            disabled={!formData.role || isLoading}
            className={`w-full px-6 py-3 rounded-lg font-medium transition-colors ${
              !formData.role || isLoading
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-green-600 text-white hover:bg-green-700'
            }`}
          >
            Next
          </button>
        </div>
        
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Already have an account? <span className="text-green-600 cursor-pointer hover:underline">Sign In</span>
          </p>
        </div>
      </div>
    </div>
  );
};

const StepTwoProfessional: React.FC<SignUpFormProps> = ({ formData, updateFormData, errors }) => {
    const { data: professionalRoles = [], isLoading } = useQuery({
    queryKey: ['professionalRoles'],
    queryFn: fetchProfessionalRoles,
  });
  return (
    <div className="space-y-4">
      <InputField
        label="Full Name"
        value={formData.fullName || ''}
        onChange={(value) => updateFormData('fullName', value)}
        placeholder="Enter your full name"
        required
        error={errors.fullName}
      />
      <InputField
        label="Email Address"
        type="email"
        value={formData.email || ''}
        onChange={(value) => updateFormData('email', value)}
        placeholder="Enter your email address"
        required
        error={errors.email}
      />
      {/* <SelectField
        label="Select Role"
        value={formData.otherRoleName || ''}
        onChange={(value) => updateFormData('otherRoleName', value)}
        options={DROPDOWN_OPTIONS.professionalRoles}
        placeholder="Select your role"
        required
      /> */}
       <ApiSelectField<LookUp>
        label="Select Role"
        value={formData.otherRoleName || ''}
        onChange={(value) => updateFormData('otherRoleName', value)}
        options={professionalRoles}
        placeholder="Select your role"
        required
        isLoading={isLoading}
         valueKey="id"
         labelKey="name"
      />
      <PasswordField
        label="Password"
        value={formData.password || ''}
        onChange={(value) => updateFormData('password', value)}
        placeholder="Enter your password"
        error={errors.password}
      />
      <PasswordField
        label="Confirm Password"
        value={formData.confirmPassword || ''}
        onChange={(value) => updateFormData('confirmPassword', value)}
        placeholder="Confirm your password"
        error={errors.confirmPassword}
      />
    </div>
  )
};

const StepTwoCompany: React.FC<SignUpFormProps> = ({ formData, updateFormData, errors }) => {
  const { data: companyTypes = [], isLoading } = useQuery({
    queryKey: ['companyTypes'],
    queryFn: fetchCompanyTypes,
  });
  return (
     <div className="space-y-4">
    <InputField
      label="Company Name"
      value={formData.companyName || ''}
      onChange={(value) => updateFormData('companyName', value)}
      placeholder="Enter company name"
      required
      error={errors.companyName}
    />
    <InputField
      label="Company Email"
      type="email"
      value={formData.companyEmail || ''}
      onChange={(value) => updateFormData('companyEmail', value)}
      placeholder="Enter company email"
      required
      error={errors.companyEmail}
    />
    {/* <SelectField
      label="Company Type"
      value={formData.companyType || ''}
      onChange={(value) => updateFormData('companyType', value)}
      options={DROPDOWN_OPTIONS.companyTypes}
      placeholder="Select company type"
      required
      error={errors.companyType}
    /> */}
       <ApiSelectField<LookUp>
        label="Company Type"
        value={formData.companyType || ''}
        onChange={(value) => updateFormData('companyType', value)}
        options={companyTypes}
        placeholder="Select company type"
        required
        error={errors.companyType}
        isLoading={isLoading}
         valueKey="id"
         labelKey="name"
      />
    <PasswordField
      label="Password"
      value={formData.password || ''}
      onChange={(value) => updateFormData('password', value)}
      placeholder="Enter your password"
      error={errors.password}
    />
    <PasswordField
      label="Confirm Password"
      value={formData.confirmPassword || ''}
      onChange={(value) => updateFormData('confirmPassword', value)}
      placeholder="Confirm your password"
      error={errors.confirmPassword}
    />
  </div>
  )
};

const StepTwoResearcher: React.FC<SignUpFormProps> = ({ formData, updateFormData, errors }) => (
  <div className="space-y-4">
    <InputField
      label="Full Name"
      value={formData.fullName || ''}
      onChange={(value) => updateFormData('fullName', value)}
      placeholder="Enter your full name"
      required
      error={errors.fullName}
    />
    <InputField
      label="Email Address"
      type="email"
      value={formData.email || ''}
      onChange={(value) => updateFormData('email', value)}
      placeholder="Enter your email address"
      required
      error={errors.email}
    />
    <PasswordField
      label="Password"
      value={formData.password || ''}
      onChange={(value) => updateFormData('password', value)}
      placeholder="Enter your password"
      error={errors.password}
    />
    <PasswordField
      label="Confirm Password"
      value={formData.confirmPassword || ''}
      onChange={(value) => updateFormData('confirmPassword', value)}
      placeholder="Confirm your password"
      error={errors.confirmPassword}
    />
  </div>
);

const StepTwoTouristSite: React.FC<SignUpFormProps> = ({ formData, updateFormData, errors }) => (
  <div className="space-y-4">
    <InputField
      label="Tourist Site Name"
      value={formData.touristSiteName || ''}
      onChange={(value) => updateFormData('touristSiteName', value)}
      placeholder="Enter tourist site name"
      required
      error={errors.touristSiteName}
    />
    <InputField
      label="Tourist Site Email"
      type="email"
      value={formData.touristSiteEmail || ''}
      onChange={(value) => updateFormData('touristSiteEmail', value)}
      placeholder="Enter tourist site email"
      required
      error={errors.touristSiteEmail}
    />
    <PasswordField
      label="Password"
      value={formData.password || ''}
      onChange={(value) => updateFormData('password', value)}
      placeholder="Enter your password"
      error={errors.password}
    />
    <PasswordField
      label="Confirm Password"
      value={formData.confirmPassword || ''}
      onChange={(value) => updateFormData('confirmPassword', value)}
      placeholder="Confirm your password"
      error={errors.confirmPassword}
    />
  </div>
);

const StepTwoProfessionalBody: React.FC<SignUpFormProps> = ({ formData, updateFormData, errors }) => (
  <div className="space-y-4">
    <InputField
      label="Name of Professional Body"
      value={formData.professionalBodyName || ''}
      onChange={(value) => updateFormData('professionalBodyName', value)}
      placeholder="Enter professional body name"
      required
      error={errors.professionalBodyName}
    />
    <InputField
      label="Professional Body Email Address"
      type="email"
      value={formData.professionalBodyEmail || ''}
      onChange={(value) => updateFormData('professionalBodyEmail', value)}
      placeholder="Enter professional body email"
      required
      error={errors.professionalBodyEmail}
    />
    <TextAreaField
      label="Message"
      value={formData.message || ''}
      onChange={(value) => updateFormData('message', value)}
      placeholder="Enter your message"
      required
      error={errors.message}
    />
  </div>
);

const StepTwo: React.FC<SignUpFormProps & { onNext: () => void; onBack: () => void;   isLoading?: boolean}> = ({ formData, updateFormData, errors, onNext, onBack,isLoading = false  }) => {

  const { data: accountTypes = [] } = useQuery({
    queryKey: ['accountTypes'],
    queryFn: fetchAccountTypes,
  });
  const roleName = getRoleName(formData.role, accountTypes);
  const isProfessionalBody = roleName === 'Professional Body';
  // formData.role
  const renderRoleSpecificForm = () => {
    switch (roleName) {
      case 'Professional':
        return <StepTwoProfessional formData={formData} updateFormData={updateFormData} errors={errors} />;
      case 'Company':
        return <StepTwoCompany formData={formData} updateFormData={updateFormData} errors={errors} />;
      case 'Researcher':
        return <StepTwoResearcher formData={formData} updateFormData={updateFormData} errors={errors} />;
      case 'Tourist Site':
        return <StepTwoTouristSite formData={formData} updateFormData={updateFormData} errors={errors} />;
      case 'Professional Body':
        return <StepTwoProfessionalBody formData={formData} updateFormData={updateFormData} errors={errors} />;
      default:
        return null;
    }
  };

  const getButtonText = () => {
    // if (formData.role === 'Professional Body') {
    //   return 'Send Message';
    // }
     if (isProfessionalBody) {
      return isLoading ? 'Sending...' : 'Send Message';
    }
    return 'Next';
  };

  return (
    <div className="space-y-6  mt-10">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Create Your Account</h2>
        <p className="text-gray-600 mb-6">Enter your credentials to create your account</p>
        <ProgressIndicator currentStep={2} totalSteps={formData.role === 'Professional Body' ? 2 : 3} />
      </div>
      
      <div className="max-w-md mx-auto space-y-6">
        {renderRoleSpecificForm()}
        
        <div className="flex gap-4">
          <button
            onClick={onBack}
            className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
          >
            Back
          </button>
          <button
            onClick={onNext}
             disabled={isLoading}
            className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            {getButtonText()}
          </button>
        </div>
      </div>
    </div>
  );
};

const StepThreeProfessional: React.FC<SignUpFormProps> = ({ formData, updateFormData }) => {
  const { data: skillOptions = [], isLoading: skillsLoading } = useQuery({
    queryKey: ['skillOptions', formData.otherRoleName],
    queryFn: () => fetchSkillOptions(typeof formData.otherRoleName === 'number' ? formData.otherRoleName : undefined),
    enabled: !!formData.otherRoleName && formData.otherRoleName !== '',
  });
   React.useEffect(() => {
    if (formData.otherRoleName) {
      updateFormData('skillSet', []);
    }
  }, [formData.otherRoleName]);
  return (
     <div className="space-y-4">
    <InputField
      label="Role"
      value={formData.otherRoleName || ''}
      onChange={(value) => updateFormData('otherRoleName', value)}
      placeholder="Enter your role"
      required
    />
    <QualificationsField
      qualifications={formData.qualifications || ['']}
      onChange={(qualifications) => updateFormData('qualifications', qualifications)}
    />
    <InputField
      label="Years of Experience"
      type="number"
      value={formData.yearsOfExperience?.toString() || ''}
      onChange={(value) => updateFormData('yearsOfExperience', parseInt(value) || 0)}
      placeholder="Enter your years of experience"
      required
    />
     <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Your Skill Set *</label>
        {!formData.otherRoleName || formData.otherRoleName === '' ? (
          <div className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 text-center">
            Please select a professional role first
          </div>
        ) : (
          <>
            <select
              multiple
              value={formData.skillSet || []}
              onChange={(e) => {
                const values = Array.from(e.target.selectedOptions, option => option.value);
                updateFormData('skillSet', values);
              }}
              disabled={skillsLoading || skillOptions.length === 0}
              className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                skillsLoading || skillOptions.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              size={4}
            >
              {skillOptions.map(skill => (
                <option key={skill.id} value={skill.id}>{skill.name}</option>
              ))}
            </select>
            <p className="text-sm text-gray-500 mt-1">
              {skillsLoading 
                ? 'Loading skills...' 
                : skillOptions.length === 0 
                ? 'No skills available for selected role'
                : 'Hold Ctrl/Cmd to select multiple skills'
              }
            </p>
          </>
        )}
      </div>
    <InputField
      label="Skill Not Listed?"
      value={formData.skillNotListed || ''}
      onChange={(value) => updateFormData('skillNotListed', value)}
      placeholder="Enter skill"
    />
    <CheckboxField
      id="generalConsent"
      label="I consent to the platform's use of data I provide on the platform. I understand that the data provided will be protected according to the platform's privacy policy."
      checked={formData.generalConsent || false}
      onChange={(checked) => updateFormData('generalConsent', checked)}
    />
  </div>
  )
};

const StepThreeCompany: React.FC<SignUpFormProps> = ({ formData, updateFormData }) => {

   const { data: states = [], isLoading: statesLoading } = useQuery({
    queryKey: ['states'],
    queryFn: fetchStates,
   });
  
  const { data: cities = [], isLoading: citiesLoading } = useQuery({
    queryKey: ['cities', formData.state],
    queryFn: () => fetchCitiesByState(typeof formData.state === 'number' ? formData.state : undefined),
    enabled: !!formData.state && formData.state !== '',
  });

   const { data: localGovernments = [], isLoading: lgLoading } = useQuery({
    queryKey: ['localGovernments', formData.state],
    queryFn: () => fetchLocalGovernmentsByState(typeof formData.state === 'number' ? formData.state : undefined),
    enabled: !!formData.state && formData.state !== '',
   });
  
   React.useEffect(() => {
    if (formData.state) {
      updateFormData('city', '');
      updateFormData('localGovernment', '');
    }
  }, [formData.state]);

  return (
     <div className="space-y-4">
    <InputField
      label="Date Opened"
      type="date"
      value={formData.dateOpened || ''}
      onChange={(value) => updateFormData('dateOpened', value)}
      required
    />
    {/* <SelectField
      label="City"
      value={formData.city || ''}
      onChange={(value) => updateFormData('city', value)}
      options={DROPDOWN_OPTIONS.cities}
      placeholder="Select city"
      required
    /> */}
        <ApiSelectField<LookUp>
        label="State"
        value={formData.state || ''}
        onChange={(value) => updateFormData('state', value)}
        options={states}
        placeholder="Select state"
        required
        valueKey="id"
         labelKey="name"
        isLoading={statesLoading}
      />

    {/* <SelectField
      label="Local Government"
      value={formData.localGovernment || ''}
      onChange={(value) => updateFormData('localGovernment', value)}
      options={DROPDOWN_OPTIONS.localGovernments}
      placeholder="Select local government"
      required
    /> */}
      
        <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
        {!formData.state || formData.state === '' ? (
          <div className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 text-center">
            Please select a state first
          </div>
        ) : (
          <ApiSelectField<LookUp>
            label=""
            value={formData.city || ''}
            onChange={(value) => updateFormData('city', value)}
            options={cities}
            placeholder="Select city"
              required = {true}
              valueKey="id"
               labelKey="name"
            isLoading={citiesLoading}
          />
        )}
      </div>

    {/* <SelectField
      label="State"
      value={formData.state || ''}
      onChange={(value) => updateFormData('state', value)}
      options={DROPDOWN_OPTIONS.states}
      placeholder="Select state"
      required
    /> */}
      
        <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Local Government *</label>
        {!formData.state || formData.state === '' ? (
          <div className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 text-center">
            Please select a state first
          </div>
        ) : (
          <ApiSelectField<LookUp>
            label=""
            value={formData.localGovernment || ''}
            onChange={(value) => updateFormData('localGovernment', value)}
            options={localGovernments}
            placeholder="Select local government"
              required
              labelKey="name"
                valueKey="id"
            isLoading={lgLoading}
          />
        )}
      </div>
    <InputField
      label="Phone Number"
      type="tel"
      value={formData.phoneNumber || ''}
      onChange={(value) => updateFormData('phoneNumber', value)}
      placeholder="Enter phone number"
      required
    />
    <CheckboxField
      id="companyConsent"
      label="I consent to the platform's use of data I provide on the platform. I understand that the data provided will be protected according to the platform's privacy policy."
      checked={formData.generalConsent || false}
      onChange={(checked) => updateFormData('generalConsent', checked)}
    />
  </div>
  )
};

// const StepThreeResearcher: React.FC<SignUpFormProps> = ({ formData, updateFormData }) => (
//   <div className="space-y-4">
//     <SelectField
//       label="Purpose"
//       value={formData.purpose || ''}
//       onChange={(value) => updateFormData('purpose', value)}
//       options={DROPDOWN_OPTIONS.purposes}
//       placeholder="Select purpose"
//       required
//     />
//     <SelectField
//       label="Country"
//       value={formData.country || ''}
//       onChange={(value) => updateFormData('country', value)}
//       options={DROPDOWN_OPTIONS.countries}
//       placeholder="Select country"
//       required
//     />
//     <SelectField
//       label="City"
//       value={formData.city || ''}
//       onChange={(value) => updateFormData('city', value)}
//       options={DROPDOWN_OPTIONS.cities}
//       placeholder="Select city"
//     />
//     <SelectField
//       label="Local Government"
//       value={formData.localGovernment || ''}
//       onChange={(value) => updateFormData('localGovernment', value)}
//       options={DROPDOWN_OPTIONS.localGovernments}
//       placeholder="Select local government"
//     />
//     <SelectField
//       label="State"
//       value={formData.state || ''}
//       onChange={(value) => updateFormData('state', value)}
//       options={DROPDOWN_OPTIONS.states}
//       placeholder="Select state"
//     />
//     <InputField
//       label="Phone Number"
//       type="tel"
//       value={formData.phoneNumber || ''}
//       onChange={(value) => updateFormData('phoneNumber', value)}
//       placeholder="Enter phone number"
//       required
//     />
//     <div className="space-y-3">
//       <CheckboxField
//         id="dataConsent"
//         label="I consent to the platform's use of data I provide on the platform. I understand that the data provided will be protected according to the platform's privacy policy."
//         checked={formData.dataConsent || false}
//         onChange={(checked) => updateFormData('dataConsent', checked)}
//       />
//       <CheckboxField
//         id="ethicalAgreement"
//         label="I agree to use the platform ethically and in accordance with its terms of service."
//         checked={formData.ethicalAgreement || false}
//         onChange={(checked) => updateFormData('ethicalAgreement', checked)}
//       />
//     </div>
//   </div>
// );

const StepThreeResearcher: React.FC<SignUpFormProps> = ({ formData, updateFormData }) => {
  const { data: purposes = [], isLoading: purposesLoading } = useQuery({
    queryKey: ['purposes'],
    queryFn: fetchPurposes,
  });

  const { data: countries = [], isLoading: countriesLoading } = useQuery({
    queryKey: ['countries'],
    queryFn: fetchCountries,
  });

  const { data: states = [], isLoading: statesLoading } = useQuery({
    queryKey: ['states'],
    queryFn: fetchStates,
  });

  const { data: cities = [], isLoading: citiesLoading } = useQuery({
    queryKey: ['cities', formData.state],
    queryFn: () => fetchCitiesByState(typeof formData.state === 'number' ? formData.state : undefined),
    enabled: !!formData.state && formData.state !== '',
  });

  const { data: localGovernments = [], isLoading: lgLoading } = useQuery({
    queryKey: ['localGovernments', formData.state],
    queryFn: () => fetchLocalGovernmentsByState(typeof formData.state === 'number' ? formData.state : undefined),
    enabled: !!formData.state && formData.state !== '',
  });

  React.useEffect(() => {
    if (formData.state) {
      updateFormData('city', '');
      updateFormData('localGovernment', '');
    }
  }, [formData.state]);

  return (
    <div className="space-y-4">
      <ApiSelectField<LookUp>
        label="Purpose"
        value={formData.purpose || ''}
        onChange={(value) => updateFormData('purpose', value)}
        options={purposes}
        placeholder="Select purpose"
        valueKey="id"
         labelKey="name"
        required
        isLoading={purposesLoading}
      />
      <ApiSelectField<LookUp>
        label="Country"
        value={formData.country || ''}
        onChange={(value) => updateFormData('country', value)}
        options={countries}
        placeholder="Select country"
        required
        valueKey="id"
         labelKey="name"
        isLoading={countriesLoading}
      />
      <ApiSelectField<LookUp>
        label="State"
        value={formData.state || ''}
        onChange={(value) => updateFormData('state', value)}
        options={states}
        placeholder="Select state"
        isLoading={statesLoading}
         valueKey="id"
         labelKey="name"
      />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
        {!formData.state || formData.state === '' ? (
          <div className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 text-center">
            Please select a state first
          </div>
        ) : (
          <ApiSelectField<LookUp>
            label=""
            value={formData.city || ''}
            onChange={(value) => updateFormData('city', value)}
            options={cities}
            placeholder="Select city"
              isLoading={citiesLoading}
               valueKey="id"
              labelKey="name"
          />
        )}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Local Government</label>
        {!formData.state || formData.state === '' ? (
          <div className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 text-center">
            Please select a state first
          </div>
        ) : (
          <ApiSelectField<LookUp>
            label=""
            value={formData.localGovernment || ''}
            onChange={(value) => updateFormData('localGovernment', value)}
            options={localGovernments}
            placeholder="Select local government"
              isLoading={lgLoading}
               valueKey="id"
              labelKey="name"
          />
        )}
      </div>
      <InputField
        label="Phone Number"
        type="tel"
        value={formData.phoneNumber || ''}
        onChange={(value) => updateFormData('phoneNumber', value)}
        placeholder="Enter phone number"
        required
      />
      <div className="space-y-3">
        <CheckboxField
          id="dataConsent"
          label="I consent to the platform's use of data I provide on the platform. I understand that the data provided will be protected according to the platform's privacy policy."
          checked={formData.dataConsent || false}
          onChange={(checked) => updateFormData('dataConsent', checked)}
        />
        <CheckboxField
          id="ethicalAgreement"
          label="I agree to use the platform ethically and in accordance with its terms of service."
          checked={formData.ethicalAgreement || false}
          onChange={(checked) => updateFormData('ethicalAgreement', checked)}
        />
      </div>
    </div>
  );
};

// const StepThreeTouristSite: React.FC<SignUpFormProps> = ({ formData, updateFormData }) => (
//   <div className="space-y-4">
//     <InputField
//       label="Date Opened"
//       type="date"
//       value={formData.dateOpened || ''}
//       onChange={(value) => updateFormData('dateOpened', value)}
//       required
//     />
//     <InputField
//       label="Address"
//       value={formData.address || ''}
//       onChange={(value) => updateFormData('address', value)}
//       placeholder="Enter address"
//       required
//     />
//     <SelectField
//       label="State"
//       value={formData.state || ''}
//       onChange={(value) => updateFormData('state', value)}
//       options={DROPDOWN_OPTIONS.states}
//       placeholder="Select state"
//       required
//     />
//     <SelectField
//       label="Local Government"
//       value={formData.localGovernment || ''}
//       onChange={(value) => updateFormData('localGovernment', value)}
//       options={DROPDOWN_OPTIONS.localGovernments}
//       placeholder="Select local government"
//       required
//     />
//     <SelectField
//       label="Geopolitical Zone"
//       value={formData.geopoliticalZone || ''}
//       onChange={(value) => updateFormData('geopoliticalZone', value)}
//       options={DROPDOWN_OPTIONS.geopoliticalZones}
//       placeholder="Select geopolitical zone"
//       required
//     />
//     <InputField
//       label="Phone Number"
//       type="tel"
//       value={formData.phoneNumber || ''}
//       onChange={(value) => updateFormData('phoneNumber', value)}
//       placeholder="Enter phone number"
//       required
//     />
//     <CheckboxField
//       id="touristConsent"
//       label="I consent to the platform's use of data I provide on the platform. I understand that the data provided will be protected according to the platform's privacy policy."
//       checked={formData.generalConsent || false}
//       onChange={(checked) => updateFormData('generalConsent', checked)}
//     />
//   </div>
// );

const StepThreeTouristSite: React.FC<SignUpFormProps> = ({ formData, updateFormData }) => {
  const { data: states = [], isLoading: statesLoading } = useQuery({
    queryKey: ['states'],
    queryFn: fetchStates,
  });

  const { data: geopoliticalZones = [], isLoading: zonesLoading } = useQuery({
    queryKey: ['geopoliticalZones'],
    queryFn: fetchGeopoliticalZones,
  });

  const { data: localGovernments = [], isLoading: lgLoading } = useQuery({
    queryKey: ['localGovernments', formData.state],
    queryFn: () => fetchLocalGovernmentsByState(typeof formData.state === 'number' ? formData.state : undefined),
    enabled: !!formData.state && formData.state !== '',
  });

  React.useEffect(() => {
    if (formData.state) {
      updateFormData('localGovernment', '');
    }
  }, [formData.state]);

  return (
    <div className="space-y-4">
      <InputField
        label="Date Opened"
        type="date"
        value={formData.dateOpened || ''}
        onChange={(value) => updateFormData('dateOpened', value)}
        required
      />
      <InputField
        label="Address"
        value={formData.address || ''}
        onChange={(value) => updateFormData('address', value)}
        placeholder="Enter address"
        required
      />
      <ApiSelectField<LookUp>
        label="State"
        value={formData.state || ''}
        onChange={(value) => updateFormData('state', value)}
        options={states}
        placeholder="Select state"
        required
        isLoading={statesLoading}
         valueKey="id"
         labelKey="name"
      />
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Local Government *</label>
        {!formData.state || formData.state === '' ? (
          <div className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 text-center">
            Please select a state first
          </div>
        ) : (
          <ApiSelectField<LookUp>
            label=""
            value={formData.localGovernment || ''}
            onChange={(value) => updateFormData('localGovernment', value)}
            options={localGovernments}
            placeholder="Select local government"
            required
              isLoading={lgLoading}
               valueKey="id"
               labelKey="name"
          />
        )}
      </div>
      <ApiSelectField<LookUp>
        label="Geopolitical Zone"
        value={formData.geopoliticalZone || ''}
        onChange={(value) => updateFormData('geopoliticalZone', value)}
        options={geopoliticalZones}
        placeholder="Select geopolitical zone"
        required
        isLoading={zonesLoading}
         valueKey="id"
         labelKey="name"
      />
      <InputField
        label="Phone Number"
        type="tel"
        value={formData.phoneNumber || ''}
        onChange={(value) => updateFormData('phoneNumber', value)}
        placeholder="Enter phone number"
        required
      />
      <CheckboxField
        id="touristConsent"
        label="I consent to the platform's use of data I provide on the platform. I understand that the data provided will be protected according to the platform's privacy policy."
        checked={formData.generalConsent || false}
        onChange={(checked) => updateFormData('generalConsent', checked)}
      />
    </div>
  );
};

const StepThree: React.FC<SignUpFormProps & { onNext: () => void; onBack: () => void; isLoading?: boolean }> = ({ formData, updateFormData, errors, onNext, onBack,isLoading = false  }) => {
   const { data: accountTypes = [] } = useQuery({
    queryKey: ['accountTypes'],
    queryFn: fetchAccountTypes,
   });
  //formData.role

  const roleName = getRoleName(formData.role, accountTypes);
  const renderRoleSpecificForm = () => {
    switch (roleName) {
      case 'Professional':
        return <StepThreeProfessional formData={formData} updateFormData={updateFormData} errors={errors} />;
      case 'Company':
        return <StepThreeCompany formData={formData} updateFormData={updateFormData} errors={errors} />;
      case 'Researcher':
        return <StepThreeResearcher formData={formData} updateFormData={updateFormData} errors={errors} />;
      case 'Tourist Site':
        return <StepThreeTouristSite formData={formData} updateFormData={updateFormData} errors={errors} />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 mt-10">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">Complete Your Profile</h2>
        <p className="text-gray-600 mb-6">Enter your credentials to complete sign-up</p>
        <ProgressIndicator currentStep={3} totalSteps={3} />
      </div>
      
      <div className="max-w-md mx-auto space-y-6">
        {renderRoleSpecificForm()}
        
        <div className="flex gap-4">
          <button
            onClick={onBack}
            disabled = {isLoading}
             className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
              isLoading 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Back
          </button>
          <button
            onClick={onNext}
            disabled={isLoading}
             className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors flex items-center justify-center ${
              isLoading
                ? 'bg-green-400 text-white cursor-not-allowed'
                : 'bg-green-600 text-white hover:bg-green-700'
            }`}
          >
             {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </>
            ) : (
              'Complete Registration'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// Export all components
export {
  StepOne,
  StepTwo,
  StepTwoProfessional,
  StepTwoCompany,
  StepTwoResearcher,
  StepTwoTouristSite,
  StepTwoProfessionalBody,
  StepThree,
  StepThreeProfessional,
  StepThreeCompany,
  StepThreeResearcher,
  StepThreeTouristSite
};