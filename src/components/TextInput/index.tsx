import { type InputHTMLAttributes } from 'react';
//import clsx from 'clsx';

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export default function TextInput({ label, error, className = '', required, ...rest }: Props) {
   const baseClasses = 'border rounded-lg px-4 py-2.5 sm:py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors text-sm sm:text-base w-full'
  const errorClasses = error ? 'border-red-500' : 'border-gray-300'
  const combinedClasses = `${baseClasses} ${errorClasses} ${className}`
  return (
     <div className="flex flex-col gap-1 sm:gap-2">
      {label && (
        <label className="text-sm font-medium text-gray-900">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        {...rest}
        required={required}
        className={combinedClasses}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}
