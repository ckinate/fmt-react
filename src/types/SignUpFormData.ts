export interface SignUpFormData {
  role: string;
  // Professional fields
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  otherRoleName?: string;
  qualifications?: string[];
  yearsOfExperience?: number;
  skillSet?: string[];
  skillNotListed?: string;
  
  // Company fields
  companyName?: string;
  companyEmail?: string;
  companyType?: string;
  dateOpened?: string;
  city?: string;
  localGovernment?: string;
  state?: string;
  phoneNumber?: string;
  
  // Researcher fields
  purpose?: string;
  country?: string;
  
  // Tourist Site fields
  touristSiteName?: string;
  touristSiteEmail?: string;
  address?: string;
  geopoliticalZone?: string;
  
  // Professional Body fields
  professionalBodyName?: string;
  professionalBodyEmail?: string;
  message?: string;
  
  // Consent checkboxes
  dataConsent?: boolean;
  ethicalAgreement?: boolean;
  generalConsent?: boolean;
}

 export interface SignUpFormProps {
  formData: SignUpFormData;
  updateFormData: (field: keyof SignUpFormData, value: any) => void;
  errors: Record<string, string>;
}


// API Registration Types
export interface ProfessionalRegistrationData {
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  areaOfExpertise: number;
  roleId: number;
  yearsOfExperience: number;
  qualifications: string[];
  skillSets: number[];
  privacyAgreement: boolean;
}

export interface CompanyRegistrationData {
  companyEmail: string;
  password: string;
  confirmPassword: string;
  companyName: string;
  companyType: number;
  roleId: number;
  dateOpened: string;
  city: number;
  localGovernment: number;
  state: number;
  phoneNumber: string;
  privacyAgreement: boolean;
}

 export interface ResearcherRegistrationData {
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  roleId: number;
  purpose: number;
  country: number;
  state?: number;
  city?: number;
  localGovernment?: number;
  phoneNumber: string;
  dataConsent: boolean;
  ethicalAgreement: boolean;
}

export interface TouristSiteRegistrationData {
  touristSiteEmail: string;
  password: string;
  confirmPassword: string;
  touristSiteName: string;
  roleId: number;
  dateOpened: string;
  address: string;
  state: number;
  localGovernment: number;
  geopoliticalZone: number;
  phoneNumber: string;
  privacyAgreement: boolean;
}

export interface ProfessionalBodyMessageData {
  professionalBodyName: string;
  professionalBodyEmail: string;
  message: string;
}


export interface UserSignupData {
  email: string;
  fullName?: string;
  companyName?: string;
  companyEmail?: string;
  touristSiteName?: string;
  touristSiteEmail?: string;
  professionalBodyName?: string;
  professionalBodyEmail?: string;
  role: string | number;
  accountType?: string; // Store the role name for easy access
}