import { ChevronDown, Search, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface MultiSelectDropdownProps {
  value: string | string[];
  onChange: (value: string | string[]) => void;
  options: string[];
  placeholder: string;
  multiSelect?: boolean;
  showSearch?: boolean;
  maxHeight?: string;
}

const MultiSelectDropdownCustom = ({ 
  value, 
  onChange, 
  options, 
  placeholder, 
  multiSelect = false,
  showSearch = true,
  maxHeight = "200px"
}: MultiSelectDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Convert value to array for consistent handling
  const selectedValues = Array.isArray(value) ? value : [value];
  
  // Filter options based on search term
  const filteredOptions = options.filter(option =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle clicking outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && showSearch && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen, showSearch]);

  const handleOptionClick = (option: string) => {
    if (multiSelect) {
      const currentValues = Array.isArray(value) ? value : [];
      let newValues: string[];
      
      if (currentValues.includes(option)) {
        // Remove option if already selected
        newValues = currentValues.filter(v => v !== option);
      } else {
        // Add option if not selected
        newValues = [...currentValues, option];
      }
      
      onChange(newValues);
    } else {
      // Single select
      onChange(option);
      setIsOpen(false);
      setSearchTerm("");
    }
  };

  const removeSelectedItem = (itemToRemove: string, event: React.MouseEvent) => {
    event.stopPropagation();
    if (multiSelect && Array.isArray(value)) {
      const newValues = value.filter(v => v !== itemToRemove);
      onChange(newValues);
    }
  };

  const getDisplayValue = () => {
    if (multiSelect && Array.isArray(value)) {
      if (value.length === 0) {
        return placeholder;
      }
      return `${value.length} selected`;
    }
    
    const singleValue = Array.isArray(value) ? value[0] : value;
    if (!singleValue || singleValue === options[0]) {
      return placeholder;
    }
    return singleValue;
  };

  const isSelected = (option: string) => {
    return selectedValues.includes(option);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-left flex items-center justify-between hover:border-gray-400 transition-colors min-h-[42px]"
      >
        <div className="flex-1 flex items-center gap-2 overflow-hidden">
          {multiSelect && Array.isArray(value) && value.length > 0 ? (
            <div className="flex flex-wrap gap-1 max-w-full">
              {value.slice(0, 2).map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 text-xs rounded-md"
                >
                  <span className="truncate max-w-20">{item}</span>
                  <X
                    className="w-3 h-3 cursor-pointer hover:text-green-900"
                    onClick={(e) => removeSelectedItem(item, e)}
                  />
                </span>
              ))}
              {value.length > 2 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md">
                  +{value.length - 2} more
                </span>
              )}
            </div>
          ) : (
            <span className={
              (!value || value === options[0] || (Array.isArray(value) && value.length === 0))
                ? 'text-gray-500' 
                : 'text-gray-900'
            }>
              {getDisplayValue()}
            </span>
          )}
        </div>
        <ChevronDown className={`w-4 h-4 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
          {showSearch && (
            <div className="p-2 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            </div>
          )}
          
          <div className="py-1" style={{ maxHeight, overflowY: 'auto' }}>
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-2 text-gray-500 text-sm">
                No options found
              </div>
            ) : (
              filteredOptions.map((option, index) => (
                <button
                  key={option}
                  onClick={() => handleOptionClick(option)}
                  className={`w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center justify-between transition-colors ${
                    index === 0 ? 'rounded-t-lg' : ''
                  } ${index === filteredOptions.length - 1 ? 'rounded-b-lg' : ''}`}
                >
                  <span className="text-sm">{option}</span>
                  {multiSelect && isSelected(option) && (
                    <div className="w-4 h-4 bg-green-500 rounded-sm flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </button>
              ))
            )}
          </div>
          
          {multiSelect && Array.isArray(value) && value.length > 0 && (
            <div className="p-2 border-t border-gray-200 bg-gray-50">
              <div className="text-xs text-gray-600">
                {value.length} item{value.length !== 1 ? 's' : ''} selected
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdownCustom;


// To use single-select mode (like your original dropdown)

{/* <MultiSelectDropdown
  value={selectedValue}
  onChange={setSelectedValue}
  options={options}
  placeholder="Select option"
  multiSelect={false}
  showSearch={true}
/> */}

// To use multi-select mode

{/* <MultiSelectDropdown
  value={selectedValues}
  onChange={setSelectedValues}
  options={options}
  placeholder="Select options"
  multiSelect={true}
  showSearch={true}
  maxHeight="250px"
/> */}