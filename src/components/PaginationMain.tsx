import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface PaginationInterface{
      currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  pageSize: number;
  onPageSizeChange: (size: number) => void;
  totalItems: number;
}

const PaginationMain = ({ currentPage, totalPages, onPageChange, pageSize, onPageSizeChange, totalItems}: PaginationInterface) => {
      const [isPageSizeOpen, setIsPageSizeOpen] = useState(false);
  const pageSizeOptions = [5, 10, 20, 30, 50];
  
  // Generate page numbers to show (with ellipsis logic)
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    
    if (totalPages <= maxPagesToShow) {
      // Show all pages if total pages is small
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show pages with ellipsis logic
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, 5);
      } else if (currentPage >= totalPages - 2) {
        pages.push(totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(currentPage - 2, currentPage - 1, currentPage, currentPage + 1, currentPage + 2);
      }
    }
    
    return pages;
  };
  
  const pageNumbers = getPageNumbers();
  return (
   <div className="flex items-center justify-between py-8">
      {/* Page Info */}
      <div className="text-sm text-gray-600">
        Page {currentPage} of {totalPages}
      </div>
      
      {/* Page Numbers */}
      <div className="flex items-center gap-2">
        {pageNumbers.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
              currentPage === page
                ? 'bg-green-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {page}
          </button>
        ))}
      </div>
      
      {/* Go to Page Dropdown */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Go to Page</span>
        <div className="relative">
          <button
            onClick={() => setIsPageSizeOpen(!isPageSizeOpen)}
            className="px-3 py-1 border border-gray-300 rounded text-sm bg-white flex items-center gap-1 hover:border-gray-400 transition-colors"
          >
            {pageSize}
            <ChevronDown className={`w-3 h-3 transition-transform ${isPageSizeOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isPageSizeOpen && (
            <div className="absolute right-0 z-10 mt-1 bg-white border border-gray-300 rounded shadow-lg">
              {pageSizeOptions.map((size) => (
                <button
                  key={size}
                  onClick={() => {
                    onPageSizeChange(size);
                    setIsPageSizeOpen(false);
                  }}
                  className="block w-full px-3 py-1 text-sm text-left hover:bg-gray-50 first:rounded-t last:rounded-b"
                >
                  {size}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PaginationMain