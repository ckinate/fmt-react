import { Link, useParams } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { mockDatabaseData } from './Explore';
import { ArrowLeft, ExternalLink, Instagram, Linkedin, LinkIcon, Mail, MapPin, Phone, Star, Twitter } from 'lucide-react';

// Declare Google Maps types
declare global {
  interface Window {
    google: any;
    initMap?: () => void;
  }
}

const TouristSiteDetail = () => {
  const { id } = useParams<{ id: string }>();
  const touristSite = mockDatabaseData.find((item) => item.id === id);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  
  if (!touristSite) {
    return (
      <div className="text-center py-10">
        <h2 className="text-2xl font-bold">Tourist Site not found</h2>
        <Link to="/" className="text-green-600 hover:underline mt-4 inline-block">
          <ArrowLeft className="inline-block mr-2" />
          Back to Explore
        </Link>
      </div>
    );
  }
  
  // Filter for other tourist sites to display at the bottom
  const otherSites = mockDatabaseData.filter(
    (item) => item.category === 'Tourist Sites' && item.id !== id
  ).slice(0, 4);

  // Initialize Google Map
  const initializeMap = () => {
    if (!window.google || !mapRef.current) return;

    const geocoder = new window.google.maps.Geocoder();
    
    // Geocode the location
    geocoder.geocode(
      { address: touristSite.location },
      (results: any[], status: string) => {
        if (status === 'OK' && results[0]) {
          const location = results[0].geometry.location;
          
          // Create map
          const map = new window.google.maps.Map(mapRef.current, {
            zoom: 15,
            center: location,
            mapTypeId: window.google.maps.MapTypeId.ROADMAP,
          });

          // Add marker
          new window.google.maps.Marker({
            position: location,
            map: map,
            title: touristSite.name,
            animation: window.google.maps.Animation.DROP,
          });

          mapInstanceRef.current = map;
        } else {
          console.error('Geocoding failed:', status);
          // Fallback to a default location or show error message
        }
      }
    );
  };

  // Load Google Maps API
  useEffect(() => {
    const loadGoogleMapsAPI = () => {
      if (window.google) {
        initializeMap();
        return;
      }

      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap`;
      script.async = true;
      script.defer = true;
      
      window.initMap = initializeMap;
      
      document.head.appendChild(script);
    };

    loadGoogleMapsAPI();

    return () => {
      // Cleanup
      if (window.initMap) {
        delete window.initMap;
      }
    };
  }, [touristSite.location]);

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="px-6 py-4 text-sm text-gray-600">
        <span>Tourist Sites</span>
        <span className="mx-2">›</span>
        <span>{touristSite.category}</span>
      </div>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-6 pb-12">
        {/* Title and Rating */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {touristSite.name || 'Ikogosi Warm Springs Resort and Conference Center'}
          </h1>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">4.1</span>
            <div className="flex">
              {[1, 2, 3, 4].map((star) => (
                <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
              <Star className="w-4 h-4 text-gray-300" />
            </div>
          </div>
        </div>

        {/* Your existing image gallery, description, contact info sections... */}
        
        {/* Location on Map - JavaScript API Version */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-6">Location On the Map</h2>
          <div className="rounded-lg overflow-hidden shadow-md">
            <div 
              ref={mapRef}
              className="w-full h-96"
              style={{ minHeight: '400px' }}
            />
          </div>
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4 text-green-600" />
              <span>{touristSite.location}</span>
            </div>
          </div>
        </div>

        {/* Rest of your existing content... */}
      </div>
    </div>
  )
}

export default TouristSiteDetail