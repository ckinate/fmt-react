// Generic dropdown option interface
 export interface DropdownOption {
  id: string | number;
  label: string;
  value: any;
  icon?: string;
  disabled?: boolean;
  [key: string]: any; // Allow additional properties
}

export interface ApiOption {
  id: number;
  name: string;
}