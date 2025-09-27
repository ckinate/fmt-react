import { Search } from "lucide-react";
import { useState } from "react";

 const categories = [
  'Accommodation',
  'Accommodation Grade',
  'Accommodation Revenue',
  'Accommodation Type',
  'Advertising Data',
  'Age Group',
  'Animations Assets',
  'Animations Companies',
  'Animations Professionals',
  'Architecture Assets',
  'Architecture Companies',
  'Architecture Professionals',
  'Arts & Crafts Assets',
  'Arts & Crafts Companies',
  'Arts & Crafts Professionals',
  'Employment Type',
  'Fashion Assets',
  'Fashion Companies',
  'Fashion Professionals',
  'Film Companies',
  'Film Professionals',
  'Literature & Publishing Assets',
  'Literature & Publishing Companies',
  'Literature & Publishing Professionals',
  'Marketing Campaigns',
  'Marketing Campaigns Insights',
  'Media Houses Companies',
  'Media Houses Insights',
  'Media Houses Professionals',
  'Multimedia Distribution',
  'Music Assets',
  'Music Companies',
  'Music Professionals',
  'Other Revenue',
  'Performing Arts Assets',
  'Performing Arts Companies',
  'Performing Arts Professionals',
  'Photography Assets',
  'Photography Professionals',
  'Photography Insights',
  'Revenue',
  'Tax Type',
  'Ticket Sales',
  'Tourism Staff',
  'Tourist Activities',
  'Tourist Attraction',
  'Tourist Sites',
  'Transportation',
  'Transportation Type',
  'TV & Films',
  'Video Games Insights',
  'Video Games LifeCycle',
  'Video Games Professionals',
  'Visual Arts Assets',
  'Visual Arts Companies',
  'Visual Arts Professionals',
  'Visitor Details'
];

interface FormCategoriesProps {
  selectedCategory: string;
  onCategorySelect: (category: string) => void;

}


const FormCategories = ({ selectedCategory, onCategorySelect }: FormCategoriesProps) => {
    const [searchTerm, setSearchTerm] = useState('');
     // Filter categories based on search term
  const filteredCategories = categories.filter(category =>
    category.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
     <div className="w-1/3 bg-white  border-r border-[#E4E7EC] rounded-l-xl p-4 ml-5">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Form Categories</h3>
      
      {/* Search Input */}
      <div className="mb-4 relative">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
        />
      </div>

      {/* Categories List */}
      <div className="space-y-1 max-h-100 overflow-y-auto">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category) => (
            <button
              key={category}
              onClick={() => onCategorySelect(category)}
              className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-50 text-green-600 border-l-4 border-green-400'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {category}
            </button>
          ))
        ) : (
          <div className="text-gray-500 text-sm py-4 text-center">
            No categories found matching "{searchTerm}"
          </div>
        )}
      </div>
    </div>
  )
}

export default FormCategories