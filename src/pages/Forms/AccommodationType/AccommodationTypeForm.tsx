import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Upload } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";


// Types
interface SubmitDataPayload {
  accommodationType: string;
}

// Mock API function - replace with your actual API call
const submitAccommodationData = async (data: SubmitDataPayload): Promise<any> => {
  // Simulate API call
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.accommodationType.trim()) {
        resolve({ success: true, data });
      } else {
        reject(new Error('Accommodation type is required'));
      }
    }, 1000);
  });
};

const AccommodationTypeForm = () => {
    const [accommodationType, setAccommodationType] = useState<string>('');
    const queryClient = useQueryClient();
    const dispatch = useDispatch();

      // React Query mutation
  const submitMutation = useMutation({
    mutationFn: submitAccommodationData,
    onSuccess: (data) => {
      // Handle success
      console.log('Data submitted successfully:', data);
      
      // You can dispatch Redux actions here if needed
      // dispatch(someAction(data));
      
      // Invalidate and refetch related queries
      queryClient.invalidateQueries({ queryKey: ['accommodationData'] });
      
      // Reset form
      setAccommodationType('');
      
      // Show success message (you might want to use a toast library)
      alert('Data submitted successfully!');
    },
    onError: (error) => {
      // Handle error
      console.error('Error submitting data:', error);
      alert('Error submitting data. Please try again.');
    }
  });
    
    
      const handleSubmit = () => {
    if (!accommodationType.trim()) {
      alert('Please enter an accommodation type');
      return;
    }

    submitMutation.mutate({
      accommodationType: accommodationType.trim()
    });
  };

  const handleClear = () => {
    setAccommodationType('');
  };
    
  return (
     <div className="flex-1 bg-white p-6 rounded-r-xl  border border-[#E4E7EC]">
          <div className="max-w-2xl">
              
               <div className="mb-6 flex justify-between items-center">
                        <h2 className="text-xl font-semibold text-gray-800">Accommodation Type</h2>
                                <div className="flex flex-col items-end">
                                    
                                    <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500">
                                         <Upload className="h-4 w-4" />
                                        Import
                                        
                                        
                                    </button>
                                    <span className="text-xs text-gray-500 mt-1">Supports .xlsx, .csv, .xlx</span>
                                </div>
              </div>
              
              <div className="space-y-4">
                  <form  >
                        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Accommodation Type *
            </label>
            <input
              type="text"
              id="accommodation-type"
              placeholder="Enter accommodation type"
                value={accommodationType}
                 onChange={(e) => setAccommodationType(e.target.value)}
                disabled={submitMutation.isPending}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
                      </div>

                       <div className="flex justify-end space-x-3 mt-8">
          <button
            onClick={handleClear}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Clear
          </button>
          <button
             onClick={handleSubmit}
             disabled={submitMutation.isPending}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {submitMutation.isPending ? "Submitting..." : "Submit"}
          </button>
        </div>
                      
                   </form>
                  
              </div>
              
          </div>    
   </div>
  )
}

export default AccommodationTypeForm