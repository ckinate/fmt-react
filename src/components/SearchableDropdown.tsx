import { useEffect, useRef, useState } from "react";
import type { DropdownOption } from "../types/DropdownOption ";
import { ChevronDown, Search } from "lucide-react";


// Generic Searchable Dropdown Component Props
interface SearchableDropdownProps<T extends DropdownOption> {
  options: T[];
  selectedOption?: T | null;
  onSelect: (option: T) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  className?: string;
  buttonClassName?: string;
  dropdownClassName?: string;
  disabled?: boolean;
  searchable?: boolean;
  clearable?: boolean;
  maxHeight?: string;
  renderOption?: (option: T) => React.ReactNode;
  renderSelected?: (option: T) => React.ReactNode;
  filterFunction?: (option: T, searchTerm: string) => boolean;
  noResultsText?: string;
    emptyText?: string;
    
}


const SearchableDropdown = <T extends DropdownOption>({
     options,
  selectedOption,
  onSelect,
  placeholder = "Select option",
  searchPlaceholder = "Search...",
  className = "",
  buttonClassName = "",
  dropdownClassName = "",
  disabled = false,
  searchable = true,
  clearable = false,
  maxHeight = "max-h-60",
  renderOption,
  renderSelected,
  filterFunction,
  noResultsText = "No results found",
  emptyText = "No options available"
}: SearchableDropdownProps<T>) => {

      const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);
    
    // Default filter function
  const defaultFilterFunction = (option: T, term: string) => {
    const searchLower = term.toLowerCase();
    return (
      option.label.toLowerCase().includes(searchLower) ||
      String(option.value).toLowerCase().includes(searchLower) ||
      String(option.id).toLowerCase().includes(searchLower)
    );
    };
    
  const filteredOptions = options.filter(option => 
    !option.disabled && (
      !searchTerm || 
      (filterFunction ? filterFunction(option, searchTerm) : defaultFilterFunction(option, searchTerm))
    )
  );

   useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
   }, []);
    
     useEffect(() => {
    if (isOpen && searchable && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
     }, [isOpen, searchable]);
    
      const handleOptionSelect = (option: T) => {
    onSelect(option);
    setIsOpen(false);
    setSearchTerm("");
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(null as any);
  };

  const toggleDropdown = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const defaultRenderSelected = (option: T) => (
    <span className="flex items-center space-x-2">
      {option.icon && <span>{option.icon}</span>}
      <span>{option.label}</span>
    </span>
  );

  const defaultRenderOption = (option: T) => (
    <div className="flex items-center space-x-3">
      {option.icon && <span className="text-lg">{option.icon}</span>}
      <span className="flex-1 text-sm">{option.label}</span>
    </div>
  );

  const renderButtonContent = () => {
    if (!selectedOption) {
      return <span className="text-gray-400">{placeholder}</span>;
    }

    return renderSelected ? renderSelected(selectedOption) : defaultRenderSelected(selectedOption);
  };
      

  return (
     <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={toggleDropdown}
        disabled={disabled}
        className={`
          flex items-center justify-between w-full px-3 py-3 border border-gray-300 
          bg-gray-50 text-gray-700 text-sm rounded-md hover:bg-gray-100 
          focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent
          disabled:opacity-50 disabled:cursor-not-allowed
          ${buttonClassName}
        `}
      >
        {renderButtonContent()}
        <div className="flex items-center space-x-1">
          {clearable && selectedOption && (
            <button
              type="button"
              onClick={handleClear}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          )}
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {isOpen && (
        <div className={`
          absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-gray-300 
          rounded-md shadow-lg ${maxHeight} overflow-hidden
          ${dropdownClassName}
        `}>
          {searchable && (
            <div className="p-2 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder={searchPlaceholder}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
            </div>
          )}
          <div className="max-h-48 overflow-y-auto">
            {options.length === 0 ? (
              <div className="px-3 py-2 text-sm text-gray-500">{emptyText}</div>
            ) : filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleOptionSelect(option)}
                  className="w-full px-3 py-2 text-left hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
                >
                  {renderOption ? renderOption(option) : defaultRenderOption(option)}
                </button>
              ))
            ) : (
              <div className="px-3 py-2 text-sm text-gray-500">{noResultsText}</div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default SearchableDropdown