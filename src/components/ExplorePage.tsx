import { Link } from "react-router-dom";
import type { DatabaseItem } from "../types/DatabaseItem";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import Dropdown from "./Dropdown";
import ExploreDataCard from "./ExploreDataCard";
import PaginationMain from "./PaginationMain";



export default function ExplorePage() {
    const mockData: DatabaseItem[] = [
 {
    id: '1',
    title: 'Ikogosi Warm Springs Resort and Conference Center',
    type: 'Tourist Sites',
    category: 'Tourist Sites',
    location: 'Ikogosi',
    state: 'Ekiti State, Nigeria',
    description: 'The Ikogosi Warm Springs is a tourist attraction...',
    image: '/api/placeholder/400/300',
    rating: 4.5
  },
  {
    id: '2',
    title: 'Jane Okoro',
    type: 'Media Houses Professionals',
    category: 'Media Houses Professionals',
    location: 'Lagos',
    state: 'Lagos, Nigeria',
    description: 'Audio-Visual, multimedia and Photography fanatic',
    image: '/api/placeholder/400/300',
    profession: 'Photographer'
  },
  {
    id: '3',
    title: 'Lagos Street View',
    type: 'Tourist Sites',
    category: 'Tourist Sites',
    location: 'Lagos',
    state: 'Lagos, Nigeria',
    description: 'Vibrant street scenes from Lagos',
    image: '/api/placeholder/400/300',
    author: 'Naomi Akintola'
  },
  {
    id: '4',
    title: 'Obudu Cattle Ranch',
    type: 'Tourist Sites',
    category: 'Tourist Sites',
    location: 'Obudu',
    state: 'Cross River State, Nigeria',
    description: 'The resort is found on the Obudu Plateau...',
    image: '/api/placeholder/400/300',
    rating: 4.8
  },
  {
    id: '5',
    title: 'Sambisa Assault',
    type: 'Marketing Campaigns',
    category: 'Marketing Campaigns',
    location: 'Abuja',
    state: 'FCT, Nigeria',
    description: 'Strategic marketing campaign',
    image: '/api/placeholder/400/300'
  },
  {
    id: '6',
    title: 'All Demographics',
    type: 'Advertising Data',
    category: 'Advertising Data',
    location: 'Lagos',
    state: 'Lagos, Nigeria',
    description: 'Comprehensive demographic analysis',
    image: '/api/placeholder/400/300'
  },
  {
    id: '7',
    title: 'Yankari National Park',
    type: 'Tourist Sites',
    category: 'Tourist Sites',
    location: 'Bauchi',
    state: 'Bauchi State, Nigeria',
    description: 'Wildlife conservation and tourism destination',
    image: '/api/placeholder/400/300',
    rating: 4.3
  },
  {
    id: '8',
    title: 'David Adeleke',
    type: 'Media Houses Professionals',
    category: 'Media Houses Professionals',
    location: 'Abuja',
    state: 'FCT, Nigeria',
    description: 'Creative director and visual storyteller',
    image: '/api/placeholder/400/300',
    profession: 'Creative Director'
  },
  {
    id: '9',
    title: 'Lekki Conservation Centre',
    type: 'Tourist Sites',
    category: 'Tourist Sites',
    location: 'Lagos',
    state: 'Lagos, Nigeria',
    description: 'Nature conservation and canopy walkway',
    image: '/api/placeholder/400/300',
    rating: 4.6
  },
  {
    id: '10',
    title: 'Brand Nigeria Campaign',
    type: 'Marketing Campaigns',
    category: 'Marketing Campaigns',
    location: 'Lagos',
    state: 'Lagos, Nigeria',
    description: 'National branding and identity campaign',
    image: '/api/placeholder/400/300'
  },
  {
    id: '11',
    title: 'Millennium Park',
    type: 'Tourist Sites',
    category: 'Tourist Sites',
    location: 'Abuja',
    state: 'FCT, Nigeria',
    description: 'Urban park and recreational facility',
    image: '/api/placeholder/400/300',
    rating: 4.2
  },
  {
    id: '12',
    title: 'Sarah Johnson',
    type: 'Media Houses Professionals',
    category: 'Media Houses Professionals',
    location: 'Port Harcourt',
    state: 'Rivers State, Nigeria',
    description: 'Documentary filmmaker and producer',
    image: '/api/placeholder/400/300',
    profession: 'Filmmaker'
  },
  {
    id: '13',
    title: 'Olumo Rock',
    type: 'Tourist Sites',
    category: 'Tourist Sites',
    location: 'Abeokuta',
    state: 'Ogun State, Nigeria',
    description: 'Historic rock formation and cultural site',
    image: '/api/placeholder/400/300',
    rating: 4.4
  },
  {
    id: '14',
    title: 'Consumer Insights 2024',
    type: 'Advertising Data',
    category: 'Advertising Data',
    location: 'Lagos',
    state: 'Lagos, Nigeria',
    description: 'Market research and consumer behavior analysis',
    image: '/api/placeholder/400/300'
  },
  {
    id: '15',
    title: 'Channels Media Group',
    type: 'Media Houses Companies',
    category: 'Media Houses Companies',
    location: 'Lagos',
    state: 'Lagos, Nigeria',
    description: 'Leading media and broadcasting company',
    image: '/api/placeholder/400/300'
  },
  {
    id: '16',
    title: 'Kainji Lake National Park',
    type: 'Tourist Sites',
    category: 'Tourist Sites',
    location: 'New Bussa',
    state: 'Niger State, Nigeria',
    description: 'Wildlife sanctuary and nature reserve',
    image: '/api/placeholder/400/300',
    rating: 4.1
  },
  {
    id: '17',
    title: 'Michael Okafor',
    type: 'Media Houses Professionals',
    category: 'Media Houses Professionals',
    location: 'Enugu',
    state: 'Enugu State, Nigeria',
    description: 'Sound engineer and music producer',
    image: '/api/placeholder/400/300',
    profession: 'Sound Engineer'
  },
  {
    id: '18',
    title: 'Tourism Nigeria Initiative',
    type: 'Marketing Campaigns',
    category: 'Marketing Campaigns',
    location: 'Abuja',
    state: 'FCT, Nigeria',
    description: 'National tourism promotion campaign',
    image: '/api/placeholder/400/300'
  },
  {
    id: '19',
    title: 'Cross River Canopy Walkway',
    type: 'Tourist Sites',
    category: 'Tourist Sites',
    location: 'Calabar',
    state: 'Cross River State, Nigeria',
    description: 'Rainforest canopy walkway experience',
    image: '/api/placeholder/400/300',
    rating: 4.7
  },
  {
    id: '20',
    title: 'Digital Marketing Analytics',
    type: 'Advertising Data',
    category: 'Advertising Data',
    location: 'Lagos',
    state: 'Lagos, Nigeria',
    description: 'Online advertising performance metrics',
    image: '/api/placeholder/400/300'
  }
    ];
    
    // Dropdown options
const contentTypes = [
  'All Categories',
  'Tourist Sites',
  'Advertising Data',
  'Media Houses Companies',
  'Media Houses Professionals',
  'Marketing Campaigns'
];

const locations = [
  'All Locations',
  'Lagos',
  'Abuja',
  'Ikogosi',
  'Obudu',
  'Port Harcourt',
  'Kano',
  'Ibadan'
];

const states = [
  'All States',
  'Lagos, Nigeria',
  'Abuja, Nigeria',
  'Ekiti State, Nigeria',
  'Cross River State, Nigeria',
  'Rivers State, Nigeria',
  'Kano State, Nigeria',
  'Oyo State, Nigeria'
    ];
    
   const [searchTerm, setSearchTerm] = useState('');
  const [selectedContentType, setSelectedContentType] = useState('All Categories');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [selectedState, setSelectedState] = useState('All States');
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [pageSize, setPageSize] = useState(10);
  
  const itemsPerPage = pageSize;
    
      // Filter and search logic
  const filteredData = useMemo(() => {
    return mockData.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesContentType = selectedContentType === 'All Categories' || item.type === selectedContentType;
      const matchesLocation = selectedLocation === 'All Locations' || item.location === selectedLocation;
      const matchesState = selectedState === 'All States' || item.state === selectedState;
      
      return matchesSearch && matchesContentType && matchesLocation && matchesState;
    });
  }, [searchTerm, selectedContentType, selectedLocation, selectedState]);
    
    // Generate header text based on selected filters
  const getHeaderText = () => {
    const filters = [];
    
    if (selectedContentType !== 'All Categories') {
      filters.push(selectedContentType);
    }
    
    if (selectedLocation !== 'All Locations') {
      filters.push(selectedLocation);
    }
    
    if (selectedState !== 'All States') {
      filters.push(selectedState);
    }
    
    if (filters.length === 0) {
      return 'Showing all data';
    }
    
    return `${filters.join(', ')} data`;
  };

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedContentType('All Categories');
    setSelectedLocation('All Locations');
    setSelectedState('All States');
    setCurrentPage(1);
  };

  const applyFilters = () => {
    setCurrentPage(1);
    setShowFilters(false);
    };
     const handlePageSizeChange = (newSize: number) => {
    setPageSize(newSize);
    setCurrentPage(1); // Reset to first page when changing page size
  };
    
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-green-600 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">EXPLORE THE DATABASE</h1>
          <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto">
            Search and filter through our comprehensive collection of creative professionals, tourist sites and media assets
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search anything..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Content Type Dropdown */}
            <Dropdown
              value={selectedContentType}
              onChange={setSelectedContentType}
              options={contentTypes}
              placeholder="Content type"
            />

            {/* Location Dropdown */}
            <Dropdown
              value={selectedLocation}
              onChange={setSelectedLocation}
              options={locations}
              placeholder="Location"
            />

            {/* State Dropdown */}
            <Dropdown
              value={selectedState}
              onChange={setSelectedState}
              options={states}
              placeholder="State"
            />
          </div>

          {/* Filter Actions */}
          <div className="flex items-center justify-end">
            <div className="flex items-center gap-4">
              <button
                onClick={clearFilters}
                className="px-4 py-2 text-green-600 border border-green-600 rounded-lg hover:text-green-700 hover:border-green-700 transition-colors"
              >
                Clear
              </button>
              <button
                onClick={applyFilters}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Apply Filter
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="max-w-6xl mx-auto px-4 pb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {getHeaderText()}
          </h2>
          <p className="text-gray-600">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredData.length)} of {filteredData.length}
          </p>
        </div>

        {/* Data Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {paginatedData.map((item) => (
            <ExploreDataCard key={item.id} item={item} />
          ))}
        </div>

        {/* No Results */}
        {filteredData.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-12 h-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters</p>
          </div>
        )}

        {/* Pagination */}
           {totalPages > 1 && (
          <PaginationMain
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            pageSize={pageSize}
            onPageSizeChange={handlePageSizeChange}
            totalItems={filteredData.length}
          />
        )}
      </div>
    </div>
  )
}
