import { Calendar, ChevronDown, Upload } from "lucide-react";
import { useState } from "react";


const AccommodationForm = () => {

    const [formData, setFormData] = useState({
    accommodationName: '',
    touristSite: '',
    accommodationType: '',
    accommodationGrade: '',
    capacity: '',
    pricePerNight: '',
    dateOpened: ''
    });
    
      const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    console.log('Accommodation form submitted:', formData);
    // Handle form submission logic here
    };
    
     const handleClear = () => {
    setFormData({
      accommodationName: '',
      touristSite: '',
      accommodationType: '',
      accommodationGrade: '',
      capacity: '',
      pricePerNight: '',
      dateOpened: ''
    });
  };
  return (
   <div className="flex-1 bg-white p-6 rounded-r-xl  border border-[#E4E7EC]">
      <div className="max-w-2xl">
       <div className="mb-6 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">Accommodation</h2>
                  <div className="flex flex-col items-end">
                      
                      <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500">
                           <Upload className="h-4 w-4" />
                          Import
                          
                          
                      </button>
                      <span className="text-xs text-gray-500 mt-1">Supports .xlsx, .csv, .xlx</span>
                  </div>
        </div>

              <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                      
                                 
          {/* Accommodation Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Accommodation Name *
            </label>
            <input
              type="text"
              placeholder="Enter accommodation name"
              value={formData.accommodationName}
              onChange={(e) => handleInputChange('accommodationName', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
                      </div>
                      

                        {/* Tourist Site */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tourist Site *
            </label>
            <div className="relative">
              <select
                value={formData.touristSite}
                onChange={(e) => handleInputChange('touristSite', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
              >
                <option value="">Select tourist site</option>
                <option value="beach">Beach Resort</option>
                <option value="mountain">Mountain View</option>
                <option value="city">City Center</option>
                <option value="countryside">Countryside</option>
              </select>
              <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
                      
                  </div>
       

        

          <div className="grid grid-cols-2 gap-4">
            {/* Accommodation Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Accommodation Type *
              </label>
              <div className="relative">
                <select
                  value={formData.accommodationType}
                  onChange={(e) => handleInputChange('accommodationType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
                >
                  <option value="">Select accommodation type</option>
                  <option value="hotel">Hotel</option>
                  <option value="resort">Resort</option>
                  <option value="guesthouse">Guest House</option>
                  <option value="apartment">Apartment</option>
                </select>
                <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Accommodation Grade */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Accommodation Grade *
              </label>
              <div className="relative">
                <select
                  value={formData.accommodationGrade}
                  onChange={(e) => handleInputChange('accommodationGrade', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
                >
                  <option value="">Select accommodation grade</option>
                  <option value="5star">5 Star</option>
                  <option value="4star">4 Star</option>
                  <option value="3star">3 Star</option>
                  <option value="2star">2 Star</option>
                  <option value="1star">1 Star</option>
                </select>
                <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Capacity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Capacity *
              </label>
              <input
                type="text"
                placeholder="Enter capacity"
                value={formData.capacity}
                onChange={(e) => handleInputChange('capacity', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Price Per Night */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price Per Night *
              </label>
              <input
                type="text"
                placeholder="Enter price per night"
                value={formData.pricePerNight}
                onChange={(e) => handleInputChange('pricePerNight', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

                  {/* Date Opened */}
                  <div className="grid grid-cols-2 gap-4">
                       <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date Opened *
            </label>
            <div className="relative">
              <input
                type="date"
                value={formData.dateOpened}
                onChange={(e) => handleInputChange('dateOpened', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <Calendar className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
                      
                    </div>
         
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 mt-8">
          <button
            onClick={handleClear}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            Clear
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  )
}

export default AccommodationForm