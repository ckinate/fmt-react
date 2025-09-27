import { Upload } from "lucide-react";
import { useState } from "react";



const AccomodationGrade = () => {

    const [grade, setGrade] = useState("");
    const [loading, setLoading] = useState(false);
    const handleSubmit = async (e: React.FormEvent) => { 
          e.preventDefault();
    }

    const handleClear = () => {
    setGrade("");
  };
  return (
   <div className="flex-1 bg-white p-6 rounded-r-xl  border border-[#E4E7EC]">
          <div className="max-w-2xl">
              
               <div className="mb-6 flex justify-between items-center">
                        <h2 className="text-xl font-semibold text-gray-800">Accommodation Grade</h2>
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
              Accommodation Name *
            </label>
            <input
              type="text"
              placeholder="Enter accommodation grade"
               value={grade}
               onChange={(e) => setGrade(e.target.value)}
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
             disabled={loading}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </div>
                      
                   </form>
                  
              </div>
              
          </div>    
   </div>
  )
}

export default AccomodationGrade