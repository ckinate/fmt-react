import { useMutation } from "@tanstack/react-query";
import { useState } from "react";


// Mock API function - replace with your actual API call
const submitAccommodationRevenue = async (data: AccommodationRevenueData) => {
  // Simulate API call
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.1) {
        resolve({ success: true, data });
      } else {
        reject(new Error('Failed to submit data'));
      }
    }, 1000);
  });
};

// Types
interface AccommodationRevenueData {
  accommodation: string;
  visitorName: string;
  accommodationPrice: string;
  stayDuration: string;
  paymentMethod: string;
  dateReceived: string;
  description: string;
}

const AccommodationRevenueForm = () => {

     const [formData, setFormData] = useState<AccommodationRevenueData>({
    accommodation: '',
    visitorName: '',
    accommodationPrice: '',
    stayDuration: '',
    paymentMethod: '',
    dateReceived: '',
    description: '',
     });
    
    const [errors, setErrors] = useState<Partial<AccommodationRevenueData>>({});
    
     // React Query mutation
  const mutation = useMutation({
    mutationFn: submitAccommodationRevenue,
    onSuccess: (data) => {
      // Dispatch to Redux store if needed
      // dispatch(addAccommodationRevenue(data));
      console.log('Form submitted successfully:', data);
   
      handleClear();
    },
    onError: (error: Error) => {
      console.error('Form submission error:', error);
      
    },
  });
    
     const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name as keyof AccommodationRevenueData]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
    };
    
     const validateForm = (): boolean => {
    const newErrors: Partial<AccommodationRevenueData> = {};

    if (!formData.accommodation.trim()) {
      newErrors.accommodation = 'Accommodation is required';
    }
    if (!formData.visitorName.trim()) {
      newErrors.visitorName = 'Visitor name is required';
    }
    if (!formData.accommodationPrice.trim()) {
      newErrors.accommodationPrice = 'Accommodation price is required';
    }
    if (!formData.stayDuration.trim()) {
      newErrors.stayDuration = 'Stay duration is required';
    }
    if (!formData.paymentMethod.trim()) {
      newErrors.paymentMethod = 'Payment method is required';
    }
    if (!formData.dateReceived.trim()) {
      newErrors.dateReceived = 'Date received is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
    };
     const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    mutation.mutate(formData);
    };
     const handleClear = () => {
    setFormData({
      accommodation: '',
      visitorName: '',
      accommodationPrice: '',
      stayDuration: '',
      paymentMethod: '',
      dateReceived: '',
      description: '',
    });
    setErrors({});
  };
  return (
      <div className="bg-white rounded-r-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Accommodation Revenue</h2>
        <button
          type="button"
          className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={mutation.isPending}
        >
          Import
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Accommodation */}
          <div>
            <label htmlFor="accommodation" className="block text-sm font-medium text-gray-700 mb-1">
              Accommodation *
            </label>
            <select
              id="accommodation"
              name="accommodation"
              value={formData.accommodation}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.accommodation ? 'border-red-300' : 'border-gray-300'
              }`}
            >
              <option value="">Select accommodation used</option>
              <option value="hotel-room">Hotel Room</option>
              <option value="guest-house">Guest House</option>
              <option value="apartment">Apartment</option>
              <option value="villa">Villa</option>
              <option value="hostel">Hostel</option>
            </select>
            {errors.accommodation && (
              <p className="mt-1 text-sm text-red-600">{errors.accommodation}</p>
            )}
          </div>

          {/* Visitor Name */}
          <div>
            <label htmlFor="visitorName" className="block text-sm font-medium text-gray-700 mb-1">
              Visitor name *
            </label>
            <select
              id="visitorName"
              name="visitorName"
              value={formData.visitorName}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.visitorName ? 'border-red-300' : 'border-gray-300'
              }`}
            >
              <option value="">Enter visitor name</option>
              <option value="john-doe">John Doe</option>
              <option value="jane-smith">Jane Smith</option>
              <option value="mike-johnson">Mike Johnson</option>
            </select>
            {errors.visitorName && (
              <p className="mt-1 text-sm text-red-600">{errors.visitorName}</p>
            )}
          </div>

          {/* Accommodation Price */}
          <div>
            <label htmlFor="accommodationPrice" className="block text-sm font-medium text-gray-700 mb-1">
              Accommodation Price *
            </label>
            <input
              type="text"
              id="accommodationPrice"
              name="accommodationPrice"
              value={formData.accommodationPrice}
              onChange={handleInputChange}
              placeholder="Enter accommodation price"
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.accommodationPrice ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.accommodationPrice && (
              <p className="mt-1 text-sm text-red-600">{errors.accommodationPrice}</p>
            )}
          </div>

          {/* Stay Duration */}
          <div>
            <label htmlFor="stayDuration" className="block text-sm font-medium text-gray-700 mb-1">
              Stay Duration *
            </label>
            <input
              type="text"
              id="stayDuration"
              name="stayDuration"
              value={formData.stayDuration}
              onChange={handleInputChange}
              placeholder="Enter stay duration"
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.stayDuration ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.stayDuration && (
              <p className="mt-1 text-sm text-red-600">{errors.stayDuration}</p>
            )}
          </div>

          {/* Payment Method */}
          <div>
            <label htmlFor="paymentMethod" className="block text-sm font-medium text-gray-700 mb-1">
              Payment Method *
            </label>
            <select
              id="paymentMethod"
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.paymentMethod ? 'border-red-300' : 'border-gray-300'
              }`}
            >
              <option value="">Method of payment (eg cash, cheque card)</option>
              <option value="cash">Cash</option>
              <option value="credit-card">Credit Card</option>
              <option value="debit-card">Debit Card</option>
              <option value="bank-transfer">Bank Transfer</option>
              <option value="cheque">Cheque</option>
              <option value="mobile-money">Mobile Money</option>
            </select>
            {errors.paymentMethod && (
              <p className="mt-1 text-sm text-red-600">{errors.paymentMethod}</p>
            )}
          </div>

          {/* Date Received */}
          <div>
            <label htmlFor="dateReceived" className="block text-sm font-medium text-gray-700 mb-1">
              Date Received *
            </label>
            <input
              type="date"
              id="dateReceived"
              name="dateReceived"
              value={formData.dateReceived}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                errors.dateReceived ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.dateReceived && (
              <p className="mt-1 text-sm text-red-600">{errors.dateReceived}</p>
            )}
          </div>
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Enter description..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
          />
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={handleClear}
            disabled={mutation.isPending}
            className="px-6 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Clear
          </button>
          <button
            type="submit"
            disabled={mutation.isPending}
            className="px-6 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {mutation.isPending ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </>
            ) : (
              'Submit'
            )}
          </button>
        </div>
      </form>

      {/* Error/Success Messages */}
      {mutation.isError && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-600">
            Error: {mutation.error?.message || 'An error occurred while submitting the form'}
          </p>
        </div>
      )}

      {mutation.isSuccess && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md">
          <p className="text-sm text-green-600">
            Form submitted successfully!
          </p>
        </div>
      )}
    </div>
  )
}

export default AccommodationRevenueForm