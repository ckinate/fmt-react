import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../context/toastContext";
import { httpClient } from "../../services/httpClient";
import TextInput from "../../components/TextInput";
import Button from "../../components/Button";
import type { SignUpFormData } from "../../types/SignUpFormData";
import { StepOne, StepThree, StepTwo } from "./StepComponents";
import { useMutation, useQuery } from "@tanstack/react-query";
import { fetchAccountTypes, registerUser, sendProfessionalBodyMessage } from "../../services/apiServices";
import { getRoleName, transformToCompanyRegistration, transformToProfessionalBodyMessage, transformToProfessionalRegistration, transformToResearcherRegistration, transformToTouristSiteRegistration } from "./DataConversion";
import { useDispatch } from "react-redux";
import { setSignupData } from "../../store/slices/authSlice";



export default function SignUpPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<SignUpFormData>({ role: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { showToast } = useToast();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get account types to determine role name
  const { data: accountTypes = [] } = useQuery({
    queryKey: ['accountTypes'],
    queryFn: fetchAccountTypes,
  });

   // Helper function to extract signup data for Redux
  const extractSignupDataForRedux = (formData: SignUpFormData, accountTypes: any[]) => {
    const roleName = getRoleName(formData.role, accountTypes);
    
    let email = '';
    let fullName = '';
    
    // Extract email and name based on role type
    switch (roleName) {
      case 'Professional':
      case 'Researcher':
        email = formData.email || '';
        fullName = formData.fullName || '';
        break;
      case 'Company':
        email = formData.companyEmail || '';
        fullName = formData.companyName || '';
        break;
      case 'Tourist Site':
        email = formData.touristSiteEmail || '';
        fullName = formData.touristSiteName || '';
        break;
      case 'Professional Body':
        email = formData.professionalBodyEmail || '';
        fullName = formData.professionalBodyName || '';
        break;
      default:
        email = formData.email || '';
        fullName = formData.fullName || '';
    }

    return {
      email,
      fullName,
      companyName: formData.companyName,
      companyEmail: formData.companyEmail,
      touristSiteName: formData.touristSiteName,
      touristSiteEmail: formData.touristSiteEmail,
      professionalBodyName: formData.professionalBodyName,
      professionalBodyEmail: formData.professionalBodyEmail,
      role: formData.role,
      accountType: roleName,
    };
  };

    // Registration mutation
  const registrationMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      console.log('Registration successful:', data);
       // Save signup data to Redux before navigating
      const signupData = extractSignupDataForRedux(formData, accountTypes);
      dispatch(setSignupData(signupData));
      
      showToast('Registration successful! Please check your email for verification code.', 'success');
      navigate('/signupEmailVerification');
      alert('Registration completed successfully!');
      // You can add navigation logic here, e.g., redirect to login page
      // or show a success modal
    },
    onError: (error: Error) => {
      console.error('Registration failed:', error.message);
      alert(`Registration failed: ${error.message}`);
    },
  });

  // Professional Body message mutation
  const messageMutation = useMutation({
    mutationFn: sendProfessionalBodyMessage,
    onSuccess: (data) => {
      console.log('Message sent successfully:', data);
        // But we can still save the data if needed for other purposes
      const signupData = extractSignupDataForRedux(formData, accountTypes);
      dispatch(setSignupData(signupData));
      
      showToast('Message sent successfully! You will be contacted soon.', 'success');
      // Navigate to a success page or login
      navigate('/login');
      
    },
    onError: (error: Error) => {
      console.error('Failed to send message:', error.message);
      alert(`Failed to send message: ${error.message}`);
    },
  });

   const updateFormData = (field: keyof SignUpFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

   const getMaxSteps = () => {
    return formData.role === 'Professional Body' ? 2 : 3;
  };

   const validateStep = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!formData.role) newErrors.role = 'Please select a role';
    }

    if (currentStep === 2) {
      //  const role = formData.role;
      const roleName = getRoleName(formData.role, accountTypes);
      
      // Common validations for roles with passwords
      if (['Professional', 'Company', 'Researcher', 'Tourist Site'].includes(roleName)) {
        if (!formData.password) newErrors.password = 'Password is required';
        if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirm password is required';
        if (formData.password !== formData.confirmPassword) {
          newErrors.confirmPassword = 'Passwords do not match';
        }
      }

      // Role-specific validations
      switch (roleName) {
        case 'Professional':
          if (!formData.fullName) newErrors.fullName = 'Full name is required';
          if (!formData.email) newErrors.email = 'Email is required';
          break;
        case 'Company':
          if (!formData.companyName) newErrors.companyName = 'Company name is required';
          if (!formData.companyEmail) newErrors.companyEmail = 'Company email is required';
          if (!formData.companyType) newErrors.companyType = 'Company type is required';
          break;
        case 'Researcher':
          if (!formData.fullName) newErrors.fullName = 'Full name is required';
          if (!formData.email) newErrors.email = 'Email is required';
          break;
        case 'Tourist Site':
          if (!formData.touristSiteName) newErrors.touristSiteName = 'Tourist site name is required';
          if (!formData.touristSiteEmail) newErrors.touristSiteEmail = 'Tourist site email is required';
          break;
        case 'Professional Body':
          if (!formData.professionalBodyName) newErrors.professionalBodyName = 'Professional body name is required';
          if (!formData.professionalBodyEmail) newErrors.professionalBodyEmail = 'Professional body email is required';
          if (!formData.message) newErrors.message = 'Message is required';
          break;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

   const handleNext = () => {
     if (validateStep()) {
      const roleName = getRoleName(formData.role, accountTypes);
      if (currentStep === getMaxSteps() || (roleName === 'Professional Body' && currentStep === 2)) {
        handleSubmit();
      } else {
        setCurrentStep(prev => prev + 1);
      }
    }
  };

    const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = () => {
    const roleName = getRoleName(formData.role, accountTypes);
    
     if (roleName === 'Professional Body') {
      // Send message for Professional Body
      const messageData = transformToProfessionalBodyMessage(formData);
      console.log('Sending Professional Body message:', messageData);
      messageMutation.mutate(messageData);
    } else {
      // Register user for other roles
      let registrationData: any;

      switch (roleName) {
        case 'Professional':
          registrationData = transformToProfessionalRegistration(formData);
          break;
        case 'Company':
          registrationData = transformToCompanyRegistration(formData);
          break;
        case 'Researcher':
          registrationData = transformToResearcherRegistration(formData);
          break;
        case 'Tourist Site':
          registrationData = transformToTouristSiteRegistration(formData);
          break;
        default:
          console.error('Unknown role type:', roleName);
          alert('Unknown role type. Please refresh and try again.');
          return;
      }

      console.log('Submitting registration data:', registrationData);
      registrationMutation.mutate(registrationData);
    }
    
    console.log('Form submitted:', formData);
    alert('Registration completed successfully!');
  };
   const isLoading = registrationMutation.isPending || messageMutation.isPending;

  const renderCurrentStep = () => {
    const props = { formData, updateFormData, errors, onNext: handleNext, onBack: handleBack,isLoading };
    
    switch (currentStep) {
      case 1:
        return <StepOne {...props} />;
      case 2:
        return <StepTwo {...props} />;
      case 3:
        return <StepThree {...props} />;
      default:
        return null;
    }
  };



  return (
  //  <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
  //     <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 mt-28">
  //       {renderCurrentStep()}
  //     </div>
    //   </div>
    
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8">
        
        {renderCurrentStep()}
      </div>
    </div>
  );
}
