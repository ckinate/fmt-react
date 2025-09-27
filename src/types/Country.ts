import type { DropdownOption } from "./DropdownOption ";

// Country interface extends DropdownOption
export interface Country extends DropdownOption {
  name: string;
  code: string;
  dialCode: string;
  flag: string;
}