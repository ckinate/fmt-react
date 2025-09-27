import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Upload } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";


// Types
interface AnimationAssetForm {
  name: string;
  type: string;
  ageRating: string;
  productionStage: string;
  launchDate: string;
  producer: string;
  director: string;
  voiceOverArtist: string;
  fundingStatus: string;
  costOfProduction: string;
  earnings: string;
  platformAvailable: string;
}

// Mock API function - replace with your actual API endpoint
const submitAnimationAsset = async (data: AnimationAssetForm) => {
  // Replace with your actual API call
  const response = await fetch('/api/animations-assets', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  
  if (!response.ok) {
    throw new Error('Failed to submit animation asset');
  }
  
  return response.json();
};

 

const AnimationAssetForm = () => {
    const dispatch = useDispatch();
  const queryClient = useQueryClient();

    const [formData, setFormData] = useState<AnimationAssetForm>({
    name: '',
    type: '',
    ageRating: '',
    productionStage: '',
    launchDate: '',
    producer: '',
    director: '',
    voiceOverArtist: '',
    fundingStatus: '',
    costOfProduction: '',
    earnings: '',
    platformAvailable: ''
    });
    
      const mutation = useMutation({
    mutationFn: submitAnimationAsset,
    onSuccess: () => {
      // Invalidate and refetch animation assets
      queryClient.invalidateQueries({ queryKey: ['animationAssets'] });
      
      // Reset form
      setFormData({
        name: '',
        type: '',
        ageRating: '',
        productionStage: '',
        launchDate: '',
        producer: '',
        director: '',
        voiceOverArtist: '',
        fundingStatus: '',
        costOfProduction: '',
        earnings: '',
        platformAvailable: ''
      });
      
      // You can dispatch a success action to Redux if needed
      // dispatch(addAnimationAssetSuccess(result));
      
      alert('Animation asset submitted successfully!');
    },
    onError: (error) => {
      console.error('Error submitting animation asset:', error);
      alert('Failed to submit animation asset. Please try again.');
    },
      });
    
     const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.type) {
      alert('Please fill in all required fields');
      return;
    }
    
    mutation.mutate(formData);
    };
    const handleClear = () => {
        
    }
  return (
      <div className="flex-1 bg-white p-6 rounded-r-xl  border border-[#E4E7EC]">
          <h2 className="text-xl font-semibold text-gray-800"> Animations Assets</h2>
                    <div className="flex flex-col items-end">
                                               
                           <button className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"> <Upload className="h-4 w-4" />  Import</button>
                            <span className="text-xs text-gray-500 mt-1">Supports .xlsx, .csv, .xlx</span>
                    </div>
                  <div className="space-y-4">
              
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                                   {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter name of animation"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
              required
            />
          </div>       
                         
                         
                            {/* Type */}
                             
                              <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
              Type *
            </label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
              required
            >
              <option value="">Type (e.g. 3D Digital Animation)</option>
              <option value="2D Traditional">2D Traditional</option>
              <option value="3D Digital Animation">3D Digital Animation</option>
              <option value="Stop Motion">Stop Motion</option>
              <option value="Motion Graphics">Motion Graphics</option>
              <option value="Mixed Media">Mixed Media</option>
            </select>
                  </div>
                  {/* Age Rating */}
                     
                         <div>
            <label htmlFor="ageRating" className="block text-sm font-medium text-gray-700 mb-2">
              Age Rating *
            </label>
            <select
              id="ageRating"
              name="ageRating"
              value={formData.ageRating}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
            >
              <option value="">Current rating</option>
              <option value="G">G - General Audiences</option>
              <option value="PG">PG - Parental Guidance</option>
              <option value="PG-13">PG-13 - Parents Strongly Cautioned</option>
              <option value="R">R - Restricted</option>
              <option value="NC-17">NC-17 - Adults Only</option>
            </select>
                  </div>
                  
                  {/* Production Stage */}
                      <div>
            <label htmlFor="productionStage" className="block text-sm font-medium text-gray-700 mb-2">
              Production Stage *
            </label>
            <select
              id="productionStage"
              name="productionStage"
              value={formData.productionStage}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
            >
              <option value="">Current production stage</option>
              <option value="Development">Development</option>
              <option value="Pre-production">Pre-production</option>
              <option value="Production">Production</option>
              <option value="Post-production">Post-production</option>
              <option value="Completed">Completed</option>
              <option value="Released">Released</option>
            </select>
                  </div>
                  {/* Launch Date */}
                     <div>
            <label htmlFor="launchDate" className="block text-sm font-medium text-gray-700 mb-2">
              Launch Date *
            </label>
            <input
              type="date"
              id="launchDate"
              name="launchDate"
              value={formData.launchDate}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
            />
                  </div>
                  {/* Producer */}
                    <div>
            <label htmlFor="producer" className="block text-sm font-medium text-gray-700 mb-2">
              Producer *
            </label>
            <input
              type="text"
              id="producer"
              name="producer"
              value={formData.producer}
              onChange={handleInputChange}
              placeholder="Enter producer name"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
            />
                  </div>
                  {/* Director */}
                    <div>
            <label htmlFor="director" className="block text-sm font-medium text-gray-700 mb-2">
              Director *
            </label>
            <input
              type="text"
              id="director"
              name="director"
              value={formData.director}
              onChange={handleInputChange}
              placeholder="Enter director name"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
            />
                  </div>
                  {/* Voice Over Artist */}
                      <div>
            <label htmlFor="voiceOverArtist" className="block text-sm font-medium text-gray-700 mb-2">
              Voice Over Artist *
            </label>
            <select
              id="voiceOverArtist"
              name="voiceOverArtist"
              value={formData.voiceOverArtist}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
            >
              <option value="">Select voice over artist</option>
              <option value="John Doe">John Doe</option>
              <option value="Jane Smith">Jane Smith</option>
              <option value="Mike Johnson">Mike Johnson</option>
              <option value="Sarah Williams">Sarah Williams</option>
              <option value="Other">Other</option>
            </select>
                  </div>
                  {/* Funding Status */}
                     <div>
            <label htmlFor="fundingStatus" className="block text-sm font-medium text-gray-700 mb-2">
              Funding Status *
            </label>
            <select
              id="fundingStatus"
              name="fundingStatus"
              value={formData.fundingStatus}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
            >
              <option value="">Funding status (e.g. Crowdfunded, Studio-funded)</option>
              <option value="Self-funded">Self-funded</option>
              <option value="Crowdfunded">Crowdfunded</option>
              <option value="Studio-funded">Studio-funded</option>
              <option value="Government Grant">Government Grant</option>
              <option value="Private Investment">Private Investment</option>
              <option value="Mixed Funding">Mixed Funding</option>
            </select>
                  </div>
                  {/* Cost of Production */}
                  
                     <div>
            <label htmlFor="costOfProduction" className="block text-sm font-medium text-gray-700 mb-2">
              Cost of Production *
            </label>
            <input
              type="text"
              id="costOfProduction"
              name="costOfProduction"
              value={formData.costOfProduction}
              onChange={handleInputChange}
              placeholder="Enter estimated development cost"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
            />
                  </div>
                  {/* Earnings */}
                    <div>
            <label htmlFor="earnings" className="block text-sm font-medium text-gray-700 mb-2">
              Earnings
            </label>
            <input
              type="text"
              id="earnings"
              name="earnings"
              value={formData.earnings}
              onChange={handleInputChange}
              placeholder="Enter revenue generated"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
            />
                  </div>
                  
                  {/* Platform Available */}
                     <div>
            <label htmlFor="platformAvailable" className="block text-sm font-medium text-gray-700 mb-2">
              Platform Available *
            </label>
            <select
              id="platformAvailable"
              name="platformAvailable"
              value={formData.platformAvailable}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
            >
              <option value="">e.g Netflix</option>
              <option value="Netflix">Netflix</option>
              <option value="Disney+">Disney+</option>
              <option value="Amazon Prime">Amazon Prime</option>
              <option value="Hulu">Hulu</option>
              <option value="HBO Max">HBO Max</option>
              <option value="YouTube">YouTube</option>
              <option value="Cinema">Cinema</option>
              <option value="Multiple Platforms">Multiple Platforms</option>
              <option value="Other">Other</option>
            </select>
                  </div>
                  
              </div> 
              
            
              
          </div>
          
            <div className="flex justify-end space-x-3 mt-8">
                  
                  <button
            type="button"
            onClick={handleClear}
            disabled={mutation.isPending}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Clear
                  </button>
                  
                   <button
            type="button"
            onClick={handleSubmit}
            disabled={mutation.isPending}
            className="bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white px-6 py-2 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            {mutation.isPending ? 'Submitting...' : 'Submit '}
          </button>
                  
              </div>
          
     </div>
  )
}

export default AnimationAssetForm