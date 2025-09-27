

import { Link, useParams } from 'react-router-dom';
import {  mockDatabaseData } from './Explore';
import { ArrowLeft, ExternalLink, Instagram, Linkedin, LinkIcon, Mail, MapPin, Phone, Star, Twitter } from 'lucide-react';
import { isTouristSite } from '../../types/DatabaseItem';

const TouristSiteDetail = () => {
     const { id } = useParams<{ id: string }>();
    const touristSite = mockDatabaseData.find((item) => item.id === id);
    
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
    const otherSites = mockDatabaseData.filter(isTouristSite).filter(
    (item) => item.id !== id).slice(0, 4);
    

  return (
      <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="px-6 py-4 text-sm text-gray-600">
        <span>Tourist Sites</span>
        <span className="mx-2">›</span>
        <span>{ touristSite.category}</span>
      </div>

      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-6 pb-12">
        {/* Title and Rating */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Ikogosi Warm Springs Resort and Conference Center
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

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {/* Main large image */}
          <div className="md:col-span-2 lg:col-span-2">
            <img 
              src="/api/placeholder/600/400" 
              alt="Resort main area with wooden structures and seating"
              className="w-full h-64 md:h-80 object-cover rounded-lg"
            />
          </div>
          
          {/* Side images */}
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="relative">
              <img 
                src="/api/placeholder/300/200" 
                alt="Paradise signage"
                className="w-full h-32 md:h-40 object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg font-semibold">PARADISE</span>
              </div>
            </div>
            <img 
              src="/api/placeholder/300/200" 
              alt="Swimming pool area"
              className="w-full h-32 md:h-40 object-cover rounded-lg"
            />
          </div>
        </div>

        {/* Second row of images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <img 
            src="/api/placeholder/300/200" 
            alt="Conference hall interior"
            className="w-full h-32 object-cover rounded-lg"
          />
          <img 
            src="/api/placeholder/300/200" 
            alt="Lush green landscape"
            className="w-full h-32 object-cover rounded-lg"
          />
          <img 
            src="/api/placeholder/300/200" 
            alt="Resort grounds"
            className="w-full h-32 object-cover rounded-lg"
          />
        </div>

        {/* Description Section */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-4">Description</h2>
          <p className="text-gray-700 leading-relaxed">
            Nestled in the heart of Ekiti, Nigeria, IKOGOSI WARM SPRINGS RESORT LTD offers a serene escape from the bustling city life. With its picturesque surroundings and top-notch amenities, this 4-star hotel is the perfect destination for both leisure and business travelers. Step into a world of tranquility as you enter our beautifully designed spaces, where modern luxury meets natural comfort with traditional charm. The warm and welcoming ambiance sets the tone for a memorable stay. Conveniently located, the IKOGOSI WARM SPRINGS RESORT LTD is located just 45 minutes away from the airport, you can easily reach your destination without any hassle.
          </p>
        </div>

        {/* Contact Information */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-6">Contact Information</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-green-600 mt-0.5" />
              <span className="text-gray-700">
                Ikogosi Warm Springs Resort & Conference Center, Ikogosi, 360105, Ekiti State, Nigeria.
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-green-600" />
              <span className="text-gray-700">info@ikogosiresort.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-green-600" />
              <span className="text-gray-700">+234004 938 2417</span>
            </div>
          </div>
        </div>

        {/* Social Media Handles */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-4">Social Media Handles</h2>
          <div className="flex gap-4">
            <Twitter className="w-6 h-6 text-gray-600 hover:text-blue-500 cursor-pointer" />
            <Instagram className="w-6 h-6 text-gray-600 hover:text-pink-500 cursor-pointer" />
            <Linkedin className="w-6 h-6 text-gray-600 hover:text-blue-700 cursor-pointer" />
          </div>
        </div>

        {/* Favorite Links */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-4">Favorite Links</h2>
          <div className="space-y-2">
            <a href="#" className="block text-blue-600 hover:underline">
              https://ktreak.com/itrythysalselvin/cwthygpsgjhysy
            </a>
            <a href="#" className="block text-blue-600 hover:underline">
              https://ktreak.com/itrythysalselvin/cwthygpsgjhysy
            </a>
            <a href="#" className="block text-blue-600 hover:underline">
              https://ktreak.com/itrythysalselvin/cwthygpsgjhysy
            </a>
          </div>
        </div>

        {/* Location on Map */}
          <div className="mb-12">
          <h2 className="text-xl font-semibold mb-6">Location On the Map</h2>
          <div className="rounded-lg overflow-hidden shadow-md">
            <iframe
              src={`https://www.google.com/maps?q=${encodeURIComponent(touristSite.location || 'Ikogosi Ekiti State, Nigeria')}&output=embed`}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${touristSite.name || 'Tourist Site'} Location`}
            />
          </div>
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4 text-green-600" />
              <span>{touristSite.location || 'Ikogosi Warm Springs Resort & Conference Center, Ikogosi, 360105, Ekiti State, Nigeria'}</span>
            </div>
          </div>
        </div>

        {/* Other Tourist Sites */}
         <div>
          <h2 className="text-xl font-semibold mb-6">Other Tourist Sites</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherSites.map((site) => (
              <div key={site.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <img 
                  src={site.primaryImage || "/api/placeholder/300/200"} 
                  alt={site.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{site.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>{site.location}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    {site.description?.substring(0, 50)}...
                  </p>
                  <Link 
                    to={`/tourist-site/${site.id}`}
                    className="flex items-center gap-2 text-green-600 hover:text-green-700 text-sm font-medium"
                  >
                    View Details
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default TouristSiteDetail