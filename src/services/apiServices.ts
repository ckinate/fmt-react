import type { LoginCredentials, LoginResponse } from "../types/auth";
import type { ApiOption } from "../types/DropdownOption ";
import type { ProfessionalBodyMessageData } from "../types/SignUpFormData";
import { getUserFromToken } from "../utils/jwt";
import { httpClient } from "./httpClient";


// API login function
export const loginApi = async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await httpClient.post<any>('/api/Auth/login', credentials,  { returnFullEnvelope: true });
    console.log(`The Response is ${response}`)
  
  // Extract user from JWT token
  const user = getUserFromToken(response.token);
  if (!user) {
    throw new Error('Invalid token received');
  }
  
  return {
    token: response.token,
    user
  };
};

// Lookup APIs
export const fetchAccountTypes = async (): Promise<ApiOption[]> => {
    const result = await httpClient.get<ApiOption[]>('/lookup/accountType');
    return result as ApiOption[]
};

export const fetchCompanyTypes = async (): Promise<ApiOption[]> => {
    const result = await httpClient.get<ApiOption[]>('/lookup/companyTypes');
    
    return result as ApiOption[];
};

export const fetchPurposes = async (): Promise<ApiOption[]> => {
    const result = await httpClient.get<ApiOption[]>('/lookup/purposes');
     return result as ApiOption[];
};

export const fetchCountries = async (): Promise<ApiOption[]> => {
    const result = await httpClient.get<ApiOption[]>('/lookup/countries');
      return result as ApiOption[];
};

export const fetchStates = async (): Promise<ApiOption[]> => {
 const result = await httpClient.get<ApiOption[]>('/lookup/countries');
      return result as ApiOption[];
};

export const fetchLocalGovernments = async (): Promise<ApiOption[]> => {
  const result = await httpClient.get<ApiOption[]>('/lookup/countries');
      return result as ApiOption[];
};

export const fetchCities = async (): Promise<ApiOption[]> => {
   const result = await httpClient.get<ApiOption[]>('/lookup/countries');
      return result as ApiOption[];
};

export const fetchGeopoliticalZones = async (): Promise<ApiOption[]> => {
  const result = await httpClient.get<ApiOption[]>('/lookup/countries');
      return result as ApiOption[];
};

export const fetchSkillOptions = async (professionalRoleId?: number): Promise<ApiOption[]> => {
  if (!professionalRoleId) return [];
  const result = await httpClient.get<ApiOption[]>(`/lookup/skills`, {
    params: { professionalRoleId }
  });
    return result as ApiOption[];
};

export const fetchLocalGovernmentsByState = async (stateId?: number): Promise<ApiOption[]> => {
  if (!stateId) return [];
  const result = await httpClient.get<ApiOption[]>(`/lookup/localGovernments`, {
    params: { stateId }
  });
    return result as ApiOption[]
};

export const fetchCitiesByState = async (stateId?: number): Promise<ApiOption[]> => {
  if (!stateId) return [];
  const result = await httpClient.get<ApiOption[]>(`/lookup/cities`, {
    params: { stateId }
  });
    return result  as ApiOption[]
};

export const fetchProfessionalRoles = async (): Promise<ApiOption[]> => {
   const result = await httpClient.get<ApiOption[]>('/lookup/countries');
      return result as ApiOption[];
};

// Registration API
export const registerUser = async (registrationData: any): Promise<any> => {
  return await httpClient.post<any>('/auth/register', registrationData);
};

// Professional Body message API
export const sendProfessionalBodyMessage = async (messageData: ProfessionalBodyMessageData): Promise<any> => {
  return await httpClient.post<any>('/messages/professional-body', messageData);
};