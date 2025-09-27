
import { Upload, X, FileText, Image, Video, File as FileIcon, CloudUpload } from "lucide-react";
import { useState, useRef } from "react";

// Types
export interface FileUploadFile extends File {
  id?: string;
}

export interface FileUploadProps {
  // Required props
  files: File[];
  onFilesChange: (files: File[]) => void;
  
  // Optional customization props
  label?: string;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  maxFileSize?: number; // in bytes
  disabled?: boolean;
  required?: boolean;
  error?: string;
  
  // UI customization
  className?: string;
  dropZoneClassName?: string;
  fileListClassName?: string;
  
  // Text customization
  dragText?: string;
  dropText?: string;
  browseText?: string;
  supportedFormatsText?: string;
  
  // Callbacks
  onFileRemove?: (file: File, index: number) => void;
  onError?: (error: string) => void;
  onMaxFilesReached?: () => void;
}

const MultiFileUpload: React.FC<FileUploadProps> = ({
  files,
  onFilesChange,
  label = "File Upload",
  accept = "image/*,video/*,.pdf",
  multiple = true,
  maxFiles = 10,
  maxFileSize = 10 * 1024 * 1024, // 10MB default
  disabled = false,
  required = false,
  error,
  className = "",
  dropZoneClassName = "",
  fileListClassName = "",
  dragText = "Drag & drop files here, or click to browse",
  dropText = "Drop your files here",
  browseText = "Choose Files",
  supportedFormatsText = "Supported formats: JPG, PNG, GIF, MP4, MOV, PDF",
  onFileRemove,
  onError,
  onMaxFilesReached
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Get accepted file types for validation
  const getAcceptedTypes = () => {
    return accept.split(',').map(type => type.trim());
  };

  // Validate file type
  const isFileTypeAllowed = (file: File) => {
    const acceptedTypes = getAcceptedTypes();
    return acceptedTypes.some(type => {
      if (type.startsWith('.')) {
        return file.name.toLowerCase().endsWith(type.toLowerCase());
      }
      if (type.includes('*')) {
        const baseType = type.split('/')[0];
        return file.type.startsWith(baseType);
      }
      return file.type === type;
    });
  };

  // Validate file size
  const isFileSizeAllowed = (file: File) => {
    return file.size <= maxFileSize;
  };

  // Format file size for display
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Get file icon based on type
  const getFileIcon = (file: File) => {
    const fileType = file.type.toLowerCase();
    if (fileType.startsWith('image/')) {
      return <Image className="h-4 w-4 text-blue-500" />;
    } else if (fileType.startsWith('video/')) {
      return <Video className="h-4 w-4 text-purple-500" />;
    } else if (fileType === 'application/pdf') {
      return <FileText className="h-4 w-4 text-red-500" />;
    } else {
      return <FileIcon className="h-4 w-4 text-gray-500" />;
    }
  };

  // Handle file processing
  const processFiles = (newFiles: File[]) => {
    const validFiles: File[] = [];
    const errors: string[] = [];

    newFiles.forEach(file => {
      // Check file type
      if (!isFileTypeAllowed(file)) {
        errors.push(`${file.name}: File type not allowed`);
        return;
      }

      // Check file size
      if (!isFileSizeAllowed(file)) {
        errors.push(`${file.name}: File size exceeds ${formatFileSize(maxFileSize)}`);
        return;
      }

      // Check for duplicates
      const isDuplicate = files.some(existingFile => 
        existingFile.name === file.name && existingFile.size === file.size
      );
      
      if (isDuplicate) {
        errors.push(`${file.name}: File already added`);
        return;
      }

      validFiles.push(file);
    });

    // Check max files limit
    if (files.length + validFiles.length > maxFiles) {
      const allowedCount = maxFiles - files.length;
      const allowedFiles = validFiles.slice(0, allowedCount);
      errors.push(`Only ${allowedCount} more file(s) allowed. Maximum ${maxFiles} files.`);
      
      if (allowedFiles.length > 0) {
        onFilesChange([...files, ...allowedFiles]);
      }
      
      if (onMaxFilesReached && allowedCount === 0) {
        onMaxFilesReached();
      }
    } else {
      onFilesChange([...files, ...validFiles]);
    }

    // Handle errors
    if (errors.length > 0 && onError) {
      onError(errors.join('\n'));
    }
  };

  // File input change handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (selectedFiles) {
      processFiles(Array.from(selectedFiles));
    }
    e.target.value = '';
  };

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragOver(true);
    }
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragOver(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragOver(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (disabled) return;

    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles.length > 0) {
      processFiles(Array.from(droppedFiles));
    }
  };

  // Click handler for drop zone
  const handleDropZoneClick = () => {
    if (!disabled) {
      fileInputRef.current?.click();
    }
  };

  // Remove file handler
  const handleRemoveFile = (index: number) => {
    const fileToRemove = files[index];
    const updatedFiles = files.filter((_, i) => i !== index);
    
    onFilesChange(updatedFiles);
    
    if (onFileRemove) {
      onFileRemove(fileToRemove, index);
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Label */}
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      
      {/* Drop Zone */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 transition-all duration-200 cursor-pointer ${
          disabled 
            ? 'border-gray-200 bg-gray-50 cursor-not-allowed' 
            : isDragOver 
              ? 'border-green-400 bg-green-50' 
              : error
                ? 'border-red-400 hover:border-red-300'
                : 'border-gray-300 hover:border-green-300 hover:bg-gray-50'
        } ${dropZoneClassName}`}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleDropZoneClick}
      >
        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileChange}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className="hidden"
        />
        
        {/* Drop zone content */}
        <div className="text-center">
          <CloudUpload className={`mx-auto h-12 w-12 mb-4 ${
            disabled 
              ? 'text-gray-300'
              : isDragOver 
                ? 'text-green-500' 
                : 'text-gray-400'
          }`} />
          
          {isDragOver ? (
            <div>
              <p className="text-lg font-medium text-green-600 mb-2">
                {dropText}
              </p>
              <p className="text-sm text-green-500">
                Release to upload
              </p>
            </div>
          ) : (
            <div>
              <p className={`text-lg font-medium mb-2 ${
                disabled ? 'text-gray-400' : 'text-gray-700'
              }`}>
                {dragText}
              </p>
              <p className={`text-sm mb-2 ${
                disabled ? 'text-gray-400' : 'text-gray-500'
              }`}>
                {multiple ? `Select multiple files (Max: ${maxFiles})` : 'Select a file'}
              </p>
              <p className={`text-xs ${
                disabled ? 'text-gray-300' : 'text-gray-400'
              }`}>
                {supportedFormatsText}
              </p>
              <p className={`text-xs ${
                disabled ? 'text-gray-300' : 'text-gray-400'
              }`}>
                Max file size: {formatFileSize(maxFileSize)}
              </p>
            </div>
          )}
        </div>
        
        {/* Browse button */}
        <div className="mt-4 flex justify-center">
          <span className={`inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium transition-colors ${
            disabled 
              ? 'text-gray-400 cursor-not-allowed'
              : 'text-gray-700 hover:bg-gray-50'
          }`}>
            <Upload className="mr-2 h-4 w-4" />
            {browseText}
          </span>
        </div>
      </div>

      {/* Error message */}
      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}
      
      {/* Selected files list */}
      {files.length > 0 && (
        <div className={`mt-3 space-y-2 ${fileListClassName}`}>
          <h4 className="text-sm font-medium text-gray-700">
            Selected Files ({files.length}/{maxFiles})
          </h4>
          <div className="max-h-40 overflow-y-auto space-y-2">
            {files.map((file, index) => (
              <div
                key={`${file.name}-${index}`}
                className="flex items-center justify-between bg-gray-50 p-2 rounded-md"
              >
                <div className="flex items-center space-x-2 flex-1 min-w-0">
                  {getFileIcon(file)}
                  <span className="text-sm text-gray-700 truncate">
                    {file.name}
                  </span>
                  <span className="text-xs text-gray-500">
                    ({formatFileSize(file.size)})
                  </span>
                </div>
                {!disabled && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFile(index);
                    }}
                    className="ml-2 p-1 text-red-500 hover:text-red-700 focus:outline-none"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiFileUpload;