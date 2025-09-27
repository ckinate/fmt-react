import { countries } from "../constant/countries";
import type { Country } from "../types/Country";
import SearchableDropdown from "./SearchableDropdown";

interface CountryDropdownProps {
  selectedCountry?: Country | null;
  onCountrySelect: (country: Country) => void;
  countries?: Country[];
  placeholder?: string;
  className?: string;
  showDialCodeOnly?: boolean;
  showFlagOnly?: boolean;
}

const CountryDropdown = ({
  selectedCountry,
  onCountrySelect,
  countries: customCountries = countries,
  placeholder = "Select country",
  className = "",
  showDialCodeOnly = false,
  showFlagOnly = false
}: CountryDropdownProps) => {
      const renderSelected = (country: Country) => {
    if (showFlagOnly) {
      return <span className="text-lg">{country.flag}</span>;
    }
    if (showDialCodeOnly) {
      return <span>{country.dialCode}</span>;
    }
    return (
      <span className="flex items-center space-x-2">
        <span className="text-lg">{country.flag}</span>
        <span>{country.dialCode}</span>
      </span>
    );
    };
     const renderOption = (country: Country) => (
    <div className="flex items-center space-x-3">
      <span className="text-lg">{country.flag}</span>
      <span className="flex-1 text-sm">
        {country.name} ({country.dialCode})
      </span>
    </div>
    );
      const filterFunction = (country: Country, searchTerm: string) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      country.name.toLowerCase().includes(searchLower) ||
      country.dialCode.includes(searchTerm) ||
      country.code.toLowerCase().includes(searchLower)
    );
  };
  return (
   <SearchableDropdown
      options={customCountries}
      selectedOption={selectedCountry}
      onSelect={onCountrySelect}
      placeholder={placeholder}
      searchPlaceholder="Search countries..."
      className={className}
      renderSelected={renderSelected}
      renderOption={renderOption}
      filterFunction={filterFunction}
    />
  )
}

export default CountryDropdown
