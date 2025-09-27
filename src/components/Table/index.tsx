import type { ReactNode } from "react";


export type Column<T> = {
  header: string | ReactNode;
  accessor: keyof T | ((row: T, index: number) => ReactNode);
  sortable?: boolean;
  width?: string;
  className?: string;
  headerClassName?: string;
};

type Props<T> = {
  data: T[];
  columns: Column<T>[];
  emptyMessage?: string;
  className?: string;
  headerClassName?: string;
  rowClassName?: string | ((row: T, index: number) => string);
  onRowClick?: (row: T, index: number) => void;
  loading?: boolean;
  loadingRows?: number;
};

export default function Table<T>({
  data,
  columns,
  emptyMessage = "No data available.",
  className = "",
  headerClassName = "",
  rowClassName = "",
  onRowClick,
  loading = false,
  loadingRows = 5
}: Props<T>) {
  // Loading skeleton component
  const LoadingSkeleton = () => (
    <tbody>
      {Array.from({ length: loadingRows }).map((_, index) => (
        <tr key={index} className="border-b border-gray-100">
          {columns.map((_, colIndex) => (
            <td key={colIndex} className="py-4 px-4">
              <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );

  // Empty state component
  const EmptyState = () => (
    <tbody>
      <tr>
        <td colSpan={columns.length} className="text-center py-8 text-gray-500">
          {emptyMessage}
        </td>
      </tr>
    </tbody>
  );

  // Get row class name
  const getRowClassName = (row: T, index: number) => {
    const baseClasses = "border-b border-gray-100";
    const hoverClasses = onRowClick ? "hover:bg-gray-50 cursor-pointer" : "";
    
    if (typeof rowClassName === "function") {
      return `${baseClasses} ${hoverClasses} ${rowClassName(row, index)}`;
    }
    
    return `${baseClasses} ${hoverClasses} ${rowClassName}`;
  };

  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full">
        <thead>
          <tr className={`text-left text-sm text-gray-500 border-b ${headerClassName}`}>
            {columns.map((col, index) => (
              <th
                key={index}
                className={`pb-3 ${col.width || ''} ${col.headerClassName || ''}`}
                style={{ width: col.width }}
              >
                <div className="flex items-center">
                  {col.header}
                  {col.sortable && typeof col.header === 'string' && (
                    <button className="ml-1 text-gray-400 hover:text-gray-600">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        
        {loading ? (
          <LoadingSkeleton />
        ) : data.length === 0 ? (
          <EmptyState />
        ) : (
          <tbody>
            {data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={getRowClassName(row, rowIndex)}
                onClick={() => onRowClick?.(row, rowIndex)}
              >
                {columns.map((col, colIndex) => {
                  const cellContent = typeof col.accessor === 'function'
                    ? col.accessor(row, rowIndex)
                    : (row[col.accessor] as ReactNode);
                  
                  return (
                    <td
                      key={colIndex}
                      className={`py-4 ${col.className || ''}`}
                      style={{ width: col.width }}
                    >
                      {cellContent}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        )}
      </table>
    </div>
  );
}