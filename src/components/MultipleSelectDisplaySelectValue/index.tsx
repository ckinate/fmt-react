import { useEffect, useRef, useState } from "react";
import {
  FormControl,
  OutlinedInput,
  InputAdornment,
  Chip,
  Box,
  Paper,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Checkbox,
  TextField,
  Typography,
  Divider,
} from '@mui/material';
import { Search, ExpandMore, ExpandLess, Clear } from '@mui/icons-material';

interface MultiSelectDropdownProps {
  options: string[];
  selectedValues: string[];
  onChange: (selectedValues: string[]) => void;
  placeholder?: string;
  label?: string;
  maxHeight?: number;
  searchPlaceholder?: string;
  showClearSelected?: boolean;
  disabled?: boolean;
}

const MultipleSelectDisplaySelectValue = ({
  options,
  selectedValues,
  onChange,
  placeholder = "Select options",
  label,
  maxHeight = 300,
  searchPlaceholder = "Search...",
  showClearSelected = true,
  disabled = false,
}: MultiSelectDropdownProps) => {

     const [isOpen, setIsOpen] = useState(false);
     const [searchTerm, setSearchTerm] = useState('');
     const dropdownRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLDivElement>(null);
    
    // Filter options based on search term
  const filteredOptions = options.filter(option =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );

   // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
    
     const handleToggleOption = (option: string) => {
    const newSelectedValues = selectedValues.includes(option)
      ? selectedValues.filter(value => value !== option)
      : [...selectedValues, option];
    
    onChange(newSelectedValues);
  };

  const handleRemoveChip = (optionToRemove: string) => {
    const newSelectedValues = selectedValues.filter(value => value !== optionToRemove);
    onChange(newSelectedValues);
  };

  const handleClearSelected = () => {
    onChange([]);
  };

  const getDisplayText = () => {
    if (selectedValues.length === 0) {
      return placeholder;
    }
    if (selectedValues.length === 1) {
      return selectedValues[0];
    }
    return `${selectedValues.length} selected`;
  };
    
  return (
      <Box sx={{ position: 'relative', width: '100%' }}>
      {label && (
        <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
          {label}
        </Typography>
      )}
      
      <FormControl fullWidth ref={inputRef}>
        <OutlinedInput
          value=""
          placeholder={getDisplayText()}
          disabled={disabled}
          onClick={() => !disabled && setIsOpen(!isOpen)}
          readOnly
                  sx={{
              height: 42,
            cursor: disabled ? 'default' : 'pointer',
            '& .MuiOutlinedInput-input': {
              cursor: disabled ? 'default' : 'pointer',
            },
          }}
          endAdornment={
            <InputAdornment position="end">
              {isOpen ? <ExpandLess /> : <ExpandMore />}
            </InputAdornment>
          }
          startAdornment={
            selectedValues.length > 0 ? (
              <InputAdornment position="start">
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, maxWidth: 200 }}>
                  {selectedValues.slice(0, 2).map((value) => (
                    <Chip
                      key={value}
                      label={value}
                      size="small"
                      onDelete={() => handleRemoveChip(value)}
                      deleteIcon={<Clear />}
                      sx={{ height: 24, fontSize: '0.75rem' }}
                    />
                  ))}
                  {selectedValues.length > 2 && (
                    <Chip
                      label={`+${selectedValues.length - 2}`}
                      size="small"
                      sx={{ height: 24, fontSize: '0.75rem' }}
                    />
                  )}
                </Box>
              </InputAdornment>
            ) : null
          }
        />
      </FormControl>

      {isOpen && (
        <Paper
          ref={dropdownRef}
          elevation={3}
          sx={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            zIndex: 1300,
            mt: 0.5,
            maxHeight: maxHeight,
            overflow: 'hidden',
            border: '1px solid #e0e0e0',
          }}
        >
          {/* Search Input */}
          <Box sx={{ p: 1, borderBottom: '1px solid #e0e0e0' }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              size="small"
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#f5f5f5',
                },
              }}
            />
          </Box>

          {/* Clear Selected Section */}
          {showClearSelected && selectedValues.length > 0 && (
            <>
              <Box sx={{ p: 1 }}>
                <Typography
                  variant="body2"
                  onClick={handleClearSelected}
                  sx={{
                    color: '#1976d2',
                    cursor: 'pointer',
                    '&:hover': { textDecoration: 'underline' },
                  }}
                >
                  Clear selected items
                </Typography>
              </Box>
              <Divider />
            </>
          )}

          {/* Options List */}
            <List
            sx={{
              py: 0,
              maxHeight: maxHeight - 120,
              overflow: 'auto',
            }}
          >
            {filteredOptions.length === 0 ? (
              <ListItem>
                <ListItemText
                  primary="No options found"
                  sx={{ textAlign: 'center', color: 'text.secondary' }}
                />
              </ListItem>
            ) : (
              filteredOptions.map((option) => {
                const isSelected = selectedValues.includes(option);
                return (
                  <ListItem key={option} disablePadding>
                    <ListItemButton
                      onClick={() => handleToggleOption(option)}
                      dense
                      sx={{
                        py: 0.5,
                        '&:hover': {
                          backgroundColor: '#f5f5f5',
                        },
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <Checkbox
                          edge="start"
                          checked={isSelected}
                          size="small"
                          sx={{
                            '&.Mui-checked': {
                              color: '#1976d2',
                            },
                          }}
                        />
                      </ListItemIcon>
                      <ListItemText
                        primary={option}
                        slotProps={{
                          primary: {
                            fontSize: '0.875rem',
                          },
                        }}
                      />
                    </ListItemButton>
                  </ListItem>
                );
              })
            )}
          </List>
        </Paper>
      )}
    </Box>
  )
}

export default MultipleSelectDisplaySelectValue