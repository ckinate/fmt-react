
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import ExploreDataCard from "./ExploreDataCard";
import Pagination from "./Pagination";
import type { DatabaseItem } from "../../types/DatabaseItem";
import { useLocation } from "react-router-dom";
import MultiSelectDropdown from "../../components/MultiSelectDropdown";

//    export  const mockData: DatabaseItem[] = [
//  {
//     id: '1',
//     title: 'Ikogosi Warm Springs Resort and Conference Center',
//     category: 'Tourist Sites',
//     location: 'Ikogosi',
//     state: 'Ekiti State, Nigeria',
//     description: 'The Ikogosi Warm Springs is a tourist attraction...',
//     image: '/api/placeholder/400/300',
//        rating: 4.5,
//     facilities: ['Restaurant', 'Conference Hall', 'Swimming Pool'],
//     openingHours: '8:00 AM - 6:00 PM'
//   },
//   {
//     id: '2',
//     title: 'Jane Okoro',
//     category: 'Media Houses Professionals',
//     location: 'Lagos',
//     state: 'Lagos, Nigeria',
//     description: 'Audio-Visual, multimedia and Photography fanatic',
//     image: '/api/placeholder/400/300',
//     profession: 'Photographer'
//   },
 
//      {
//       id: '3',
//     title: 'Lagos Street View',
//     category: 'Photography Database Assets',
//     location: 'Lagos',
//     state: 'Lagos, Nigeria',
//     description: 'Professional skyline photography collection',
//     image: '/api/placeholder/400/300',
//     assetType: 'Photography',
//     format: 'RAW/JPEG',
//     resolution: '4K',
//     license: 'Commercial',
//     author: 'Naomi Akintola'
    
//   },
//   {
//     id: '4',
//     title: 'Obudu Cattle Ranch',
//     category: 'Tourist Sites',
//     location: 'Obudu',
//     state: 'Cross River State, Nigeria',
//     description: 'The resort is found on the Obudu Plateau...',
//     image: '/api/placeholder/400/300',
//     rating: 4.8
//   },
//   {
//     id: '5',
//     title: 'Sambisa Assault',
//     category: 'Marketing Campaigns',
//     location: 'Abuja',
//     state: 'FCT, Nigeria',
//     description: 'Strategic marketing campaign',
//     image: '/api/placeholder/400/300'
//   },
//   {
//     id: '6',
//     title: 'All Demographics',
//     category: 'Advertising Data',
//     location: 'Lagos',
//     state: 'Lagos, Nigeria',
//     description: 'Comprehensive demographic analysis',
//     image: '/api/placeholder/400/300'
//   },
//   {
//     id: '7',
//     title: 'Yankari National Park',
//     category: 'Tourist Sites',
//     location: 'Bauchi',
//     state: 'Bauchi State, Nigeria',
//     description: 'Wildlife conservation and tourism destination',
//     image: '/api/placeholder/400/300',
//     rating: 4.3
//   },
//   {
//     id: '8',
//     title: 'David Adeleke',
//     category: 'Media Houses Professionals',
//     location: 'Abuja',
//     state: 'FCT, Nigeria',
//     description: 'Creative director and visual storyteller',
//     image: '/api/placeholder/400/300',
//     profession: 'Creative Director'
//   },
//   {
//     id: '9',
//     title: 'Lekki Conservation Centre',
//     type: 'Tourist Sites',
//     category: 'Tourist Sites',
//     location: 'Lagos',
//     state: 'Lagos, Nigeria',
//     description: 'Nature conservation and canopy walkway',
//     image: '/api/placeholder/400/300',
//     rating: 4.6
//   },
//   {
//     id: '10',
//     title: 'Brand Nigeria Campaign',
//     type: 'Marketing Campaigns',
//     category: 'Marketing Campaigns',
//     location: 'Lagos',
//     state: 'Lagos, Nigeria',
//     description: 'National branding and identity campaign',
//     image: '/api/placeholder/400/300'
//   },
//   {
//     id: '11',
//     title: 'Millennium Park',
//     type: 'Tourist Sites',
//     category: 'Tourist Sites',
//     location: 'Abuja',
//     state: 'FCT, Nigeria',
//     description: 'Urban park and recreational facility',
//     image: '/api/placeholder/400/300',
//     rating: 4.2
//   },
//   {
//     id: '12',
//     title: 'Sarah Johnson',
//     type: 'Media Houses Professionals',
//     category: 'Media Houses Professionals',
//     location: 'Port Harcourt',
//     state: 'Rivers State, Nigeria',
//     description: 'Documentary filmmaker and producer',
//     image: '/api/placeholder/400/300',
//     profession: 'Filmmaker'
//   },
//   {
//     id: '13',
//     title: 'Olumo Rock',
//     type: 'Tourist Sites',
//     category: 'Tourist Sites',
//     location: 'Abeokuta',
//     state: 'Ogun State, Nigeria',
//     description: 'Historic rock formation and cultural site',
//     image: '/api/placeholder/400/300',
//     rating: 4.4
//   },
//   {
//     id: '14',
//     title: 'Consumer Insights 2024',
//     type: 'Advertising Data',
//     category: 'Advertising Data',
//     location: 'Lagos',
//     state: 'Lagos, Nigeria',
//     description: 'Market research and consumer behavior analysis',
//     image: '/api/placeholder/400/300'
//   },
//   {
//     id: '15',
//     title: 'Channels Media Group',
//     type: 'Media Houses Companies',
//     category: 'Media Houses Companies',
//     location: 'Lagos',
//     state: 'Lagos, Nigeria',
//     description: 'Leading media and broadcasting company',
//     image: '/api/placeholder/400/300'
//   },
//   {
//     id: '16',
//     title: 'Kainji Lake National Park',
//     type: 'Tourist Sites',
//     category: 'Tourist Sites',
//     location: 'New Bussa',
//     state: 'Niger State, Nigeria',
//     description: 'Wildlife sanctuary and nature reserve',
//     image: '/api/placeholder/400/300',
//     rating: 4.1
//   },
//   {
//     id: '17',
//     title: 'Michael Okafor',
//     type: 'Media Houses Professionals',
//     category: 'Media Houses Professionals',
//     location: 'Enugu',
//     state: 'Enugu State, Nigeria',
//     description: 'Sound engineer and music producer',
//     image: '/api/placeholder/400/300',
//     profession: 'Sound Engineer'
//   },
//   {
//     id: '18',
//     title: 'Tourism Nigeria Initiative',
//     type: 'Marketing Campaigns',
//     category: 'Marketing Campaigns',
//     location: 'Abuja',
//     state: 'FCT, Nigeria',
//     description: 'National tourism promotion campaign',
//     image: '/api/placeholder/400/300'
//   },
//   {
//     id: '19',
//     title: 'Cross River Canopy Walkway',
//     type: 'Tourist Sites',
//     category: 'Tourist Sites',
//     location: 'Calabar',
//     state: 'Cross River State, Nigeria',
//     description: 'Rainforest canopy walkway experience',
//     image: '/api/placeholder/400/300',
//     rating: 4.7
//   },
//   {
//     id: '20',
//     title: 'Digital Marketing Analytics',
//     type: 'Advertising Data',
//     category: 'Advertising Data',
//     location: 'Lagos',
//     state: 'Lagos, Nigeria',
//     description: 'Online advertising performance metrics',
//     image: '/api/placeholder/400/300'
//   }
// ];
    
 export const mockDatabaseData: DatabaseItem[] = [
  // Tourist Sites
  {
    id: '1',
    category: 'Tourist Sites',
    name: 'Ikogosi Warm Springs Resort and Conference Center',
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=600&fit=crop'
    ],
    primaryImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
    description: 'Nestled in the heartland of Ekiti Nigeria, IKOGOSI WARM SPRINGS RESORT LTD offers 3 serene escapes from the bustling city life. With its picturesque surroundings and peaceful ambiance, this eco-friendly resort provides the perfect destination for both leisure and business travelers.',
    location: 'Ikogosi,Ekiti State, Nigeria',
    state: 'Ekiti State, Nigeria',
    rating: 4.1,
    contactInfo: {
      email: 'info@ikogosiwarmsprings.com',
      phone: '+2348061529417',
      website: 'https://ikogosiwarmsprings.com'
    },
    socialMedia: {
      facebook: 'https://facebook.com/ikogosiwarmsprings',
      twitter: 'https://twitter.com/ikogosiwarmsprings',
      instagram: 'https://instagram.com/ikogosiwarmsprings',
      linkedin: 'https://linkedin.com/company/ikogosiwarmsprings'
    },
    favoriteLinks: [
      'https://tripadvisor.com/ikogosiwarmsprings',
      'https://booking.com/ikogosiwarmsprings',
      'https://expedia.com/ikogosiwarmsprings'
    ],
    amenities: ['Swimming Pool', 'Conference Center', 'Restaurant', 'Spa', 'Wi-Fi'],
    openingHours: '24/7',
    entryFee: '₦5,000 per person',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20'
  },
  {
    id: '2',
    category: 'Tourist Sites',
    name: 'National Gallery',
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop'
    ],
    primaryImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
    description: 'The National Gallery showcases the finest collection of Nigerian contemporary and traditional art.',
    location: 'Lagos State, Nigeria',
    state: 'Lagos State, Nigeria',
    rating: 4.5,
    contactInfo: {
      email: 'info@nationalgallery.ng',
      phone: '+2341234567890'
    },
    socialMedia: {
      facebook: 'https://facebook.com/nationalgalleryng',
      instagram: 'https://instagram.com/nationalgalleryng'
    },
    favoriteLinks: ['https://nationalgallery.ng'],
    createdAt: '2024-01-10',
    updatedAt: '2024-01-15'
  },
  {
    id: '3',
    category: 'Tourist Sites',
    name: 'Obudu Cattle Ranch',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop'
    ],
    primaryImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    description: 'This resort is found on the Obudu Plateau in Cross River State, Nigeria. The resort features a cable car, golf course, and stunning mountain views.',
    location: 'Obudu,Cross River State, Nigeria',
    state: 'Cross River State, Nigeria',
    rating: 4.3,
    contactInfo: {
      email: 'info@obuducattleranch.com',
      phone: '+2348123456789'
    },
    socialMedia: {
      facebook: 'https://facebook.com/obuducattleranch'
    },
    createdAt: '2024-01-12',
    updatedAt: '2024-01-18'
  },

  // Media Houses Professionals
  {
    id: '4',
    category: 'Media Houses Professionals',
    name: 'Abubakar Adam',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop'
    ],
    primaryImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
    profession: 'TV Presenter',
    sector: 'Audio Visual, Multimedia and Photography Sector',
    location: 'Lagos',
    state: 'Lagos, Nigeria',
    yearsOfExperience: 10,
    qualifications: ['Bachelor of Arts in Mass Communication', 'Certified Broadcast Journalist'],
    skillSet: ['Presentation', 'Captioning and Problem Solving', 'Post Processing', 'Adaptability', 'Research & Interviewing'],
    bio: 'Experienced TV presenter with over 10 years in the broadcasting industry. Specialized in news presentation, documentaries, and live event coverage.',
    contactInfo: {
      email: 'abubakar.adam@gmail.com',
      phone: '+2348087676543'
    },
    socialMedia: {
      twitter: 'https://twitter.com/abubakaradam',
      facebook: 'https://facebook.com/abubakaradam',
      instagram: 'https://instagram.com/abubakaradam',
      linkedin: 'https://linkedin.com/in/abubakaradam'
    },
    portfolio: ['https://portfolio.abubakaradam.com'],
    createdAt: '2024-01-08',
    updatedAt: '2024-01-16'
  },
  {
    id: '5',
    category: 'Media Houses Professionals',
    name: 'Funmi Adeola',
    images: [
      'https://images.unsplash.com/photo-1494790108755-2616b332c5ea?w=800&h=600&fit=crop'
    ],
    primaryImage: 'https://images.unsplash.com/photo-1494790108755-2616b332c5ea?w=800&h=600&fit=crop',
    profession: 'On Air Personality',
    sector: 'Audio Visual, Multimedia and Photography Sector',
    location: 'Lagos',
    state: 'Lagos, Nigeria',
    yearsOfExperience: 8,
    qualifications: ['Bachelor of Arts in Theatre Arts', 'Radio Broadcasting Certificate'],
    skillSet: ['Voice Modulation', 'Content Creation', 'Audience Engagement', 'Social Media Management'],
    bio: 'Dynamic on-air personality with expertise in music shows, talk shows, and entertainment programming.',
    contactInfo: {
      email: 'funmi.adeola@gmail.com',
      phone: '+2348123456789'
    },
    socialMedia: {
      twitter: 'https://twitter.com/funmiadeola',
      instagram: 'https://instagram.com/funmiadeola'
    },
    createdAt: '2024-01-09',
    updatedAt: '2024-01-17'
  },
  {
    id: '6',
    category: 'Media Houses Professionals',
    name: 'Chinyere Wilfred',
    images: [
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&h=600&fit=crop'
    ],
    primaryImage: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=800&h=600&fit=crop',
    profession: 'TV Presenter',
    sector: 'Audio Visual, Multimedia and Photography Sector',
    location: 'Lagos',
    state: 'Lagos, Nigeria',
    yearsOfExperience: 12,
    qualifications: ['Master of Arts in Journalism', 'Broadcasting Excellence Award'],
    skillSet: ['News Anchoring', 'Field Reporting', 'Interview Techniques', 'Script Writing'],
    bio: 'Award-winning TV presenter specializing in current affairs, political interviews, and investigative journalism.',
    contactInfo: {
      email: 'chinyere.wilfred@gmail.com',
      phone: '+2348098765432'
    },
    socialMedia: {
      twitter: 'https://twitter.com/chinyerewilfred',
      linkedin: 'https://linkedin.com/in/chinyerewilfred'
    },
    createdAt: '2024-01-11',
    updatedAt: '2024-01-19'
  },

  // Media Houses Companies
  {
    id: '7',
    category: 'Media Houses Companies',
    name: 'Channels Television',
    images: [
      'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop'
    ],
    primaryImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
    companyType: 'Television Broadcasting',
    description: 'Leading television broadcasting company in Nigeria, providing news, entertainment, and educational content.',
    location: 'Lagos',
    state: 'Lagos, Nigeria',
    foundedYear: 1995,
    employees: '500-1000',
    services: ['News Broadcasting', 'Entertainment Shows', 'Documentary Production', 'Digital Media'],
    clients: ['Government Agencies', 'Corporate Organizations', 'International Media'],
    contactInfo: {
      email: 'info@channelstv.com',
      phone: '+2348012345678',
      website: 'https://channelstv.com'
    },
    socialMedia: {
      twitter: 'https://twitter.com/channelstv',
      facebook: 'https://facebook.com/channelstv',
      instagram: 'https://instagram.com/channelstv'
    },
    createdAt: '2024-01-05',
    updatedAt: '2024-01-14'
  },

  // Photography Database Professionals
  {
    id: '8',
    category: 'Photography Database Professionals',
    name: 'Jane Okoro',
    images: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=600&fit=crop'
    ],
    primaryImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=600&fit=crop',
    profession: 'Photographer',
    sector: 'Audio Visual, Multimedia and Photography Sector',
    location: 'Lagos',
    state: 'Lagos, Nigeria',
    yearsOfExperience: 7,
    qualifications: ['Bachelor of Fine Arts in Photography', 'Adobe Certified Expert'],
    skillSet: ['Portrait Photography', 'Event Photography', 'Photo Editing', 'Studio Lighting', 'Commercial Photography'],
    bio: 'Professional photographer specializing in portraits, events, and commercial photography with a unique artistic vision.',
    contactInfo: {
      email: 'jane.okoro@gmail.com',
      phone: '+2348165432109'
    },
    socialMedia: {
      instagram: 'https://instagram.com/janeokoro_photography',
      facebook: 'https://facebook.com/janeokorophotography'
    },
    portfolio: ['https://janeokoro.photography'],
    createdAt: '2024-01-13',
    updatedAt: '2024-01-21'
  },

  // Advertising Data
  {
    id: '9',
    category: 'Advertising Data',
    name: 'Coca-Cola Nigeria Campaign 2024',
    images: [
      'https://images.unsplash.com/photo-1586473219010-2ffc57b0d282?w=800&h=600&fit=crop'
    ],
    primaryImage: 'https://images.unsplash.com/photo-1586473219010-2ffc57b0d282?w=800&h=600&fit=crop',
    adType: 'Brand Campaign',
    description: 'National advertising campaign focusing on unity and togetherness during festive seasons.',
    location: 'Lagos',
    state: 'Lagos, Nigeria',
    targetAudience: 'Young Adults 18-35',
    platform: 'Television, Digital, Outdoor',
    performance: {
      impressions: 50000000,
      clicks: 2500000,
      conversions: 125000
    },
    contactInfo: {
      email: 'campaigns@cocacola.ng',
      phone: '+2348123456789'
    },
    socialMedia: {
      facebook: 'https://facebook.com/cocacolangr',
      instagram: 'https://instagram.com/cocacolangr'
    },
    createdAt: '2024-01-06',
    updatedAt: '2024-01-20'
  },

  // Marketing Campaigns
  {
    id: '10',
    category: 'Marketing Campaigns',
    name: 'GTBank Fashion Weekend 2024',
    images: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop'
    ],
    primaryImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
    campaignType: 'Event Marketing',
    description: 'Annual fashion and lifestyle event showcasing African fashion designers and promoting creative industry.',
    client: 'Guaranty Trust Bank',
    duration: '3 months planning, 3-day event',
    budget: '₦500M - ₦1B',
    location: 'Lagos',
    state: 'Lagos, Nigeria',
    objectives: ['Brand Awareness', 'Community Engagement', 'Fashion Industry Support', 'Customer Acquisition'],
    results: ['200,000+ attendees', '50M+ social media impressions', '1000+ media mentions'],
    contactInfo: {
      email: 'fashionweekend@gtbank.com',
      website: 'https://gtbankfashionweekend.com'
    },
    socialMedia: {
      instagram: 'https://instagram.com/gtbankfashionweekend',
      twitter: 'https://twitter.com/gtbankfw'
    },
    createdAt: '2024-01-07',
    updatedAt: '2024-01-22'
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
const Explore = () => {
    const location = useLocation();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContentTypes, setSelectedContentTypes] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [pageSize, setPageSize] = useState(10);
  
  const itemsPerPage = pageSize;
   
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]); 
  
  // Handle navigation state from Home component
  useEffect(() => {
    if (location.state?.filterCategory) {
      setSelectedContentTypes([location.state.filterCategory]);
      setCurrentPage(1);
    }
  }, [location.state]);
    
  // Filter and search logic
  const filteredData = useMemo(() => {
    return mockDatabaseData.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           ('description' in item && item.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
                           ('bio' in item && item.bio?.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesContentType = selectedContentTypes.length === 0 || 
                                 selectedContentTypes.includes(item.category);
      
      const matchesLocation = selectedLocations.length === 0 || 
                             selectedLocations.includes(item.location) ||
                             selectedLocations.includes(item.state);
      
      return matchesSearch && matchesContentType && matchesLocation;
    });
  }, [searchTerm, selectedContentTypes, selectedLocations]);

  // Generate header text based on selected filters
  const getHeaderText = () => {
    const filters = [];
    
    if (selectedContentTypes.length > 0) {
      filters.push(...selectedContentTypes);
    }
    
    if (selectedLocations.length > 0) {
      filters.push(...selectedLocations);
    }
    
    if (filters.length === 0) {
      return 'Showing all data';
    }
    
    return "Showing selected data";
  };

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedContentTypes([]);
    setSelectedLocations([]);
    setSelectedStates([]);
    setCurrentPage(1);
  };

  const applyFilters = () => {
    setCurrentPage(1);
    setShowFilters(false);
  };

  const handlePageSizeChange = (newSize: number) => {
    setPageSize(newSize);
    setCurrentPage(1);
  };
  return (
      <div className="bg-gray-50 min-h-screen">
      <div className="bg-green-600 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center  mt-30">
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
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 z-10" />
              <input
                type="text"
                placeholder="Search anything..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Content Type Dropdown */}
            <MultiSelectDropdown
              options={contentTypes.filter(type => type !== 'All Categories')}
              selectedValues={selectedContentTypes}
              onChange={setSelectedContentTypes}
              placeholder="Content type"
              searchPlaceholder="Search content types..."
            />

            {/* Location Dropdown */}
            <MultiSelectDropdown
              options={locations.filter(loc => loc !== 'All Locations')}
              selectedValues={selectedLocations}
              onChange={setSelectedLocations}
              placeholder="Location"
              searchPlaceholder="Search locations..."
            />

            {/* State Dropdown */}
            <MultiSelectDropdown
              options={states.filter(state => state !== 'All States')}
              selectedValues={selectedStates}
              onChange={setSelectedStates}
              placeholder="State"
              searchPlaceholder="Search states..."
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
          <Pagination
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

export default Explore