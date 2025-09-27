export interface User {
  id: string;
  fullName: string;
  email: string;
  registrationDate: string;
  role: string;
  isActive?: boolean;
}

export interface UserFormData {
  fullName: string;
  email: string;
  registrationDate: string;
  role: string;
}