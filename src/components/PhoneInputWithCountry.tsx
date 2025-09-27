import { countries } from "../constant/countries";
import type { Country } from "../types/Country";
import CountryDropdown from "./CountryDropdown";


// Phone Input Component with Country Dropdown
interface PhoneInputProps {
  value: string;
  onChange: (value: string) => void;
  countryCode: string;
  onCountryChange: (country: Country) => void;
  selectedCountry?: Country;
  placeholder?: string;
  required?: boolean;
  className?: string;
  countries?: Country[];
}

const PhoneInputWithCountry = ({
  value,
  onChange,
  countryCode,
  onCountryChange,
  selectedCountry,
  placeholder = "0000000000",
  required = false,
  className = "",
  countries: customCountries = countries
}: PhoneInputProps) => {

 const currentCountry = selectedCountry || customCountries.find(c => c.dialCode === countryCode) || customCountries[0];
  return (
   <div className={`flex ${className}`}>
      <CountryDropdown
        selectedCountry={currentCountry}
        onCountrySelect={onCountryChange}
        countries={customCountries}
        className="min-w-[120px]"
        showDialCodeOnly={false}
      />
      <input
        type="tel"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="flex-1 px-4 py-3 border border-l-0 border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
      />
    </div>
  )
}

export default PhoneInputWithCountry