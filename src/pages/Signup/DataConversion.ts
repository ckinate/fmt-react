import type { ApiOption } from "../../types/DropdownOption ";
import type { CompanyRegistrationData, ProfessionalBodyMessageData, ProfessionalRegistrationData, ResearcherRegistrationData, SignUpFormData, TouristSiteRegistrationData } from "../../types/SignUpFormData";

// Helper function to get role name by ID
export const getRoleName = (roleId: number | string, roles: ApiOption[]): string => {
  if (typeof roleId === 'string' || roleId === 0) return '';
  const role = roles.find(r => r.id === roleId);
  return role ? role.name : '';
};


export const transformToProfessionalRegistration = (formData: SignUpFormData): ProfessionalRegistrationData => {
  return {
    email: formData.email || '',
    password: formData.password || '',
    confirmPassword: formData.confirmPassword || '',
    fullName: formData.fullName || '',
    areaOfExpertise: typeof formData.otherRoleName === 'number' ? formData.otherRoleName : parseInt(formData.otherRoleName as string) || 0,
    roleId: typeof formData.role === 'number' ? formData.role : parseInt(formData.role as string) || 0,
    yearsOfExperience: formData.yearsOfExperience || 0,
    qualifications: formData.qualifications?.filter(q => q.trim()) || [],
    skillSets: formData.skillSet?.map(skill => typeof skill === 'string' ? parseInt(skill) : skill).filter(skill => !isNaN(skill)) || [],
    privacyAgreement: formData.generalConsent || false,
  };
};

 export const transformToCompanyRegistration = (formData: SignUpFormData): CompanyRegistrationData => {
  return {
    companyEmail: formData.companyEmail || '',
    password: formData.password || '',
    confirmPassword: formData.confirmPassword || '',
    companyName: formData.companyName || '',
    companyType: typeof formData.companyType === 'number' ? formData.companyType : parseInt(formData.companyType as string) || 0,
    roleId: typeof formData.role === 'number' ? formData.role : parseInt(formData.role as string) || 0,
    dateOpened: formData.dateOpened || '',
    city: typeof formData.city === 'number' ? formData.city : parseInt(formData.city as string) || 0,
    localGovernment: typeof formData.localGovernment === 'number' ? formData.localGovernment : parseInt(formData.localGovernment as string) || 0,
    state: typeof formData.state === 'number' ? formData.state : parseInt(formData.state as string) || 0,
    phoneNumber: formData.phoneNumber || '',
    privacyAgreement: formData.generalConsent || false,
  };
};


 export const transformToResearcherRegistration = (formData: SignUpFormData): ResearcherRegistrationData => {
  const baseData: ResearcherRegistrationData = {
    email: formData.email || '',
    password: formData.password || '',
    confirmPassword: formData.confirmPassword || '',
    fullName: formData.fullName || '',
    roleId: typeof formData.role === 'number' ? formData.role : parseInt(formData.role as string) || 0,
    purpose: typeof formData.purpose === 'number' ? formData.purpose : parseInt(formData.purpose as string) || 0,
    country: typeof formData.country === 'number' ? formData.country : parseInt(formData.country as string) || 0,
    phoneNumber: formData.phoneNumber || '',
    dataConsent: formData.dataConsent || false,
    ethicalAgreement: formData.ethicalAgreement || false,
  };

  // Add optional fields if they exist
  if (formData.state) {
    baseData.state = typeof formData.state === 'number' ? formData.state : parseInt(formData.state as string);
  }
  if (formData.city) {
    baseData.city = typeof formData.city === 'number' ? formData.city : parseInt(formData.city as string);
  }
  if (formData.localGovernment) {
    baseData.localGovernment = typeof formData.localGovernment === 'number' ? formData.localGovernment : parseInt(formData.localGovernment as string);
  }

  return baseData;
};


export const transformToTouristSiteRegistration = (formData: SignUpFormData): TouristSiteRegistrationData => {
  return {
    touristSiteEmail: formData.touristSiteEmail || '',
    password: formData.password || '',
    confirmPassword: formData.confirmPassword || '',
    touristSiteName: formData.touristSiteName || '',
    roleId: typeof formData.role === 'number' ? formData.role : parseInt(formData.role as string) || 0,
    dateOpened: formData.dateOpened || '',
    address: formData.address || '',
    state: typeof formData.state === 'number' ? formData.state : parseInt(formData.state as string) || 0,
    localGovernment: typeof formData.localGovernment === 'number' ? formData.localGovernment : parseInt(formData.localGovernment as string) || 0,
    geopoliticalZone: typeof formData.geopoliticalZone === 'number' ? formData.geopoliticalZone : parseInt(formData.geopoliticalZone as string) || 0,
    phoneNumber: formData.phoneNumber || '',
    privacyAgreement: formData.generalConsent || false,
  };
};

 export const transformToProfessionalBodyMessage = (formData:  SignUpFormData): ProfessionalBodyMessageData => {
  return {
    professionalBodyName: formData.professionalBodyName || '',
    professionalBodyEmail: formData.professionalBodyEmail || '',
    message: formData.message || '',
  };
};