import { Check, ChevronDown, Plus, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";


// Generic interface that can be extended
interface BaseOption {
  [key: string]: any;
}

interface ApiMultiSelectFieldProps<T extends BaseOption> {
  label: string;
  value: any[]; // Array of selected values
  onChange: (value: any[]) => void;
  options: T[];
  placeholder?: string;
  required?: boolean;
  error?: string;
  isLoading?: boolean;
  // Generic configuration
  valueKey: keyof T; // Key to use for the value (e.g., 'id', 'code', 'value')
  labelKey: keyof T; // Key to use for the display label (e.g., 'name', 'title', 'label')
  searchKeys?: (keyof T)[]; // Keys to search in (defaults to labelKey)
  maxDisplayItems?: number; // Maximum items to display in the selected text (defaults to 2)
  showSelectAll?: boolean; // Show "Select All" option (defaults to true)
  // New props for custom input
  allowCustomInput?: boolean; // Enable custom input field (defaults to false)
  customInputPlaceholder?: string; // Placeholder for custom input
  customInputLabel?: string; // Label for the "Add Custom" section
}

const ApiMultiSelectWithInputField = <T extends BaseOption> ({
  label,
  value = [],
  onChange,
  options,
  placeholder = "Select options",
  required = false,
  error,
  isLoading = false,
  valueKey,
  labelKey,
  searchKeys,
  maxDisplayItems = 2,
  showSelectAll = true,
  allowCustomInput = false,
  customInputPlaceholder = "Enter custom value",
  customInputLabel = "Add Custom Option",
}: ApiMultiSelectFieldProps<T>) => {
   const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [customInput, setCustomInput] = useState("");
  const [dropdownPosition, setDropdownPosition] = useState<"down" | "up">("down");
  const containerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const customInputRef = useRef<HTMLInputElement>(null);

  // Determine which keys to search in
  const keysToSearch = searchKeys || [labelKey];

  // Filter options based on search term
  const filteredOptions = options.filter((option) => {
    if (!searchTerm) return true;

    return keysToSearch.some((key) => {
      const fieldValue = option[key];
      if (fieldValue == null) return false;
      return String(fieldValue)
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    });
  });

  // Get selected options for display (including custom ones)
  const selectedOptions = value.map((val) => {
    // First try to find in original options
    const foundOption = options.find((option) => option[valueKey] === val);
    if (foundOption) return foundOption;
    
    // If not found and it's a custom value, create a display object
    return {
      [valueKey]: val,
      [labelKey]: val,
      isCustom: true
    } as T & { isCustom: boolean };
  });

  // Calculate dropdown position
  const calculateDropdownPosition = () => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const baseHeight = filteredOptions.length * 48 + (showSelectAll ? 48 : 0) + 60;
    const customInputHeight = allowCustomInput ? 80 : 0;
    const dropdownHeight = Math.min(baseHeight + customInputHeight, 400);

    if (spaceBelow < dropdownHeight && spaceAbove > spaceBelow) {
      setDropdownPosition("up");
    } else {
      setDropdownPosition("down");
    }
  };

  // Handle opening dropdown
  const handleToggle = () => {
    if (!isLoading) {
      setIsOpen(!isOpen);
      if (!isOpen) {
        calculateDropdownPosition();
        setSearchTerm("");
        setCustomInput("");
      }
    }
  };

  // Handle option selection/deselection
  const handleOptionToggle = (optionValue: any) => {
    const newValue = value.includes(optionValue)
      ? value.filter((v) => v !== optionValue)
      : [...value, optionValue];
    onChange(newValue);
  };

  // Handle adding custom input
  const handleAddCustom = () => {
    if (!customInput.trim()) return;
    
    const trimmedInput = customInput.trim();
    
    // Check if the value already exists in selected values
    if (value.includes(trimmedInput)) {
      setCustomInput("");
      return;
    }
    
    // Check if it exists in the original options
    const existsInOptions = options.some((option) => 
      String(option[valueKey]).toLowerCase() === trimmedInput.toLowerCase() ||
      String(option[labelKey]).toLowerCase() === trimmedInput.toLowerCase()
    );
    
    if (existsInOptions) {
      // If it exists in options, find and select it
      const existingOption = options.find((option) => 
        String(option[valueKey]).toLowerCase() === trimmedInput.toLowerCase() ||
        String(option[labelKey]).toLowerCase() === trimmedInput.toLowerCase()
      );
      if (existingOption) {
        handleOptionToggle(existingOption[valueKey]);
      }
    } else {
      // Add as custom value
      const newValue = [...value, trimmedInput];
      onChange(newValue);
    }
    
    setCustomInput("");
  };

  // Handle custom input key press
  const handleCustomInputKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleAddCustom();
    }
  };

  // Handle select all
  const handleSelectAll = () => {
    const allFilteredValues = filteredOptions.map((option) => option[valueKey]);
    const areAllSelected = allFilteredValues.every((val) =>
      value.includes(val)
    );

    if (areAllSelected) {
      // Deselect all filtered options
      const newValue = value.filter((val) => !allFilteredValues.includes(val));
      onChange(newValue);
    } else {
      // Select all filtered options (merge with existing selections)
      const newValue = [...new Set([...value, ...allFilteredValues])];
      onChange(newValue);
    }
  };

  // Handle clear all selections
  const handleClearAll = () => {
    onChange([]);
  };

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchTerm("");
        setCustomInput("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      setIsOpen(false);
      setSearchTerm("");
      setCustomInput("");
    }
  };

  // Generate display text for selected items
  const getDisplayText = () => {
    if (selectedOptions.length === 0) {
      return placeholder;
    }

    if (selectedOptions.length <= maxDisplayItems) {
      return selectedOptions
        .map((option) => String(option[labelKey]))
        .join(", ");
    }

    const firstItems = selectedOptions
      .slice(0, maxDisplayItems)
      .map((option) => String(option[labelKey]))
      .join(", ");
    const remainingCount = selectedOptions.length - maxDisplayItems;
    return `${firstItems} +${remainingCount} more`;
  };

  // Check if all filtered options are selected
  const allFilteredSelected =
    filteredOptions.length > 0 &&
    filteredOptions.every((option) => value.includes(option[valueKey]));

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-2 font-poppins">
        {label} {required && <span className="text-red-500">*</span>}
      </label>

      {/* Select Button */}
      <button
        type="button"
        onClick={handleToggle}
        disabled={isLoading}
        className={`w-full px-4 py-3 border rounded-lg bg-white text-left focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 flex items-center justify-between ${
          error ? "border-red-500" : "border-gray-300"
        } ${
          isLoading
            ? "opacity-50 cursor-not-allowed"
            : "cursor-pointer hover:border-gray-400"
        }`}
      >
        <div className="flex items-center flex-1 min-w-0">
          <span
            className={`truncate ${
              selectedOptions.length > 0 ? "text-gray-900" : "text-gray-500"
            }`}
          >
            {isLoading ? "Loading..." : getDisplayText()}
          </span>
          {selectedOptions.length > 0 && (
            <span className="ml-2 bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full flex-shrink-0">
              {selectedOptions.length}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 ml-2">
          {selectedOptions.length > 0 && (
            <span
              onClick={(e) => {
                e.stopPropagation();
                handleClearAll();
              }}
              className="text-gray-400 hover:text-gray-600 flex-shrink-0 cursor-pointer"
              title="Clear all selections"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  e.stopPropagation();
                  handleClearAll();
                }
              }}
            >
              <X className="w-4 h-4" />
            </span>
          )}
          <ChevronDown
            className={`w-5 h-5 text-gray-400 transition-transform duration-200 flex-shrink-0 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </div>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          ref={dropdownRef}
          className={`absolute left-0 right-0 bg-white border border-gray-300 rounded-lg shadow-lg z-50 ${
            dropdownPosition === "up" ? "bottom-full mb-1" : "top-full mt-1"
          }`}
          style={{ maxHeight: "400px" }}
        >
          {/* Search Input */}
          <div className="p-3 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search options..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                autoFocus
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Custom Input Section */}
          {allowCustomInput && (
            <div className="p-3 border-b border-gray-200 bg-gray-50">
              <div className="flex items-center gap-2 mb-2">
                <Plus className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-gray-700">
                  {customInputLabel}
                </span>
              </div>
              <div className="flex gap-2">
                <input
                  ref={customInputRef}
                  type="text"
                  placeholder={customInputPlaceholder}
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  onKeyPress={handleCustomInputKeyPress}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
                <button
                  onClick={handleAddCustom}
                  disabled={!customInput.trim()}
                  className="px-3 py-2 bg-green-600 text-white rounded-md text-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add
                </button>
              </div>
            </div>
          )}

          {/* Options List */}
          <div className="overflow-y-auto" style={{ maxHeight: allowCustomInput ? "250px" : "290px" }}>
            {/* Select All Option */}
            {showSelectAll && filteredOptions.length > 0 && (
              <div className="border-b border-gray-100">
                <label className="flex items-center px-4 py-3 hover:bg-gray-50 cursor-pointer">
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      checked={allFilteredSelected}
                      onChange={handleSelectAll}
                      className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500 focus:ring-2 accent-green-600"
                    />
                    {allFilteredSelected && (
                      <Check
                        className="absolute w-3 h-3 text-white pointer-events-none accent-green-600"
                        style={{ left: "2px", top: "2px" }}
                      />
                    )}
                  </div>
                  <span className="ml-3 text-sm font-medium text-gray-700">
                    {allFilteredSelected ? "Deselect All" : "Select All"}
                    {searchTerm && ` (${filteredOptions.length} filtered)`}
                  </span>
                </label>
              </div>
            )}

            {/* Individual Options */}
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-3 text-gray-500 text-center">
                No options found
                {allowCustomInput && (
                  <div className="text-xs text-gray-400 mt-1">
                    Use the input above to add a custom option
                  </div>
                )}
              </div>
            ) : (
              filteredOptions.map((option, index) => {
                const isSelected = value.includes(option[valueKey]);
                return (
                  <label
                    key={String(option[valueKey]) + index}
                    className="flex items-center px-4 py-3 hover:bg-gray-50 cursor-pointer"
                  >
                    <div className="relative flex items-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleOptionToggle(option[valueKey])}
                        className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500 focus:ring-2 accent-green-600"
                      />
                      {isSelected && (
                        <Check
                          className="absolute w-3 h-3 text-white pointer-events-none accent-green-600"
                          style={{ left: "2px", top: "2px" }}
                        />
                      )}
                    </div>
                    <span
                      className={`ml-3 text-sm ${
                        isSelected
                          ? "text-green-700 font-medium"
                          : "text-gray-900"
                      }`}
                    >
                      {String(option[labelKey])}
                    </span>
                  </label>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}

export default ApiMultiSelectWithInputField