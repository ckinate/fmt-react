import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { mockDatabaseData } from "./Explore";
import { isTouristSite, type DatabaseItem } from "../../types/DatabaseItem";
import { Facebook, Instagram, Twitter } from "@mui/icons-material";
import { ChevronLeft, ChevronRight, Clock, DollarSign, ExternalLink, Globe, Linkedin, Mail, MapPin, Phone, Star, Youtube } from "lucide-react";

const DetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const item = mockDatabaseData.find(item => item.id === id) as DatabaseItem;

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Item not found</h1>
          <Link to="/explore" className="text-green-600 hover:text-green-700">
            ← Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  const touristSite = isTouristSite(item) ? item : null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === item.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? item.images.length - 1 : prev - 1
    );
  };

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'facebook': return <Facebook className="w-5 h-5" />;
      case 'twitter': return <Twitter className="w-5 h-5" />;
      case 'instagram': return <Instagram className="w-5 h-5" />;
      case 'linkedin': return <Linkedin className="w-5 h-5" />;
      case 'youtube': return <Youtube className="w-5 h-5" />;
      default: return <Globe className="w-5 h-5" />;
    }
  };

  // Get similar items (same category, excluding current item)
  const similarItems = mockDatabaseData
    .filter(similarItem => 
      similarItem.category === item.category && 
      similarItem.id !== item.id
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link to="/explore" className="hover:text-green-600">
              {item.category}
            </Link>
            <span>›</span>
            <span className="text-gray-900 font-medium">{item.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="p-6 pb-4">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{item.name}</h1>
                {touristSite?.rating && (
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${
                            i < Math.floor(touristSite.rating!) 
                              ? 'text-yellow-500 fill-current' 
                              : 'text-gray-300'
                          }`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">{touristSite.rating}</span>
                  </div>
                )}
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin className="w-5 h-5 mr-2" />
                  <span>{item.state}</span>
                </div>
              </div>
              
             
            </div>
          </div>

          {/* Image Gallery */}
          <div className="relative">
            <div className="aspect-video bg-gray-200 relative overflow-hidden">
              <img
                src={item.images[currentImageIndex]}
                alt={`${item.name} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />
              
              {item.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {item.images.length > 1 && (
              <div className="flex gap-2 p-4 overflow-x-auto">
                {item.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      index === currentImageIndex 
                        ? 'border-green-500' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Description</h2>
              <p className="text-gray-700 leading-relaxed">
                {'description' in item ? item.description : 'bio' in item ? item.bio : ''}
              </p>
            </div>

            {/* Tourist Site Specific Content */}
            {touristSite && (
              <>
                {touristSite.amenities && (
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Amenities</h2>
                    <div className="flex flex-wrap gap-2">
                      {touristSite.amenities.map((amenity, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {(touristSite.openingHours || touristSite.entryFee) && (
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Visitor Information</h2>
                    <div className="space-y-3">
                      {touristSite.openingHours && (
                        <div className="flex items-center">
                          <Clock className="w-5 h-5 text-gray-500 mr-3" />
                          <span className="text-gray-700">{touristSite.openingHours}</span>
                        </div>
                      )}
                      {touristSite.entryFee && (
                        <div className="flex items-center">
                          <DollarSign className="w-5 h-5 text-gray-500 mr-3" />
                          <span className="text-gray-700">{touristSite.entryFee}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-gray-500 mr-3" />
                  <span className="text-gray-700">{item.state}</span>
                </div>
                {item.contactInfo.email && (
                  <div className="flex items-center">
                    <Mail className="w-5 h-5 text-gray-500 mr-3" />
                    <a 
                      href={`mailto:${item.contactInfo.email}`}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      {item.contactInfo.email}
                    </a>
                  </div>
                )}
                {item.contactInfo.phone && (
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 text-gray-500 mr-3" />
                    <a 
                      href={`tel:${item.contactInfo.phone}`}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      {item.contactInfo.phone}
                    </a>
                  </div>
                )}
                {item.contactInfo.website && (
                  <div className="flex items-center">
                    <Globe className="w-5 h-5 text-gray-500 mr-3" />
                    <a 
                      href={item.contactInfo.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800"
                    >
                      Visit Website
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Social Media */}
            {Object.keys(item.socialMedia).length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Media Handles</h3>
                <div className="flex flex-wrap gap-3">
                  {Object.entries(item.socialMedia).map(([platform, url]) => (
                    url && (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                      >
                        {getSocialIcon(platform)}
                      </a>
                    )
                  ))}
                </div>
              </div>
            )}

            {/* Favorite Links for Tourist Sites */}
            {touristSite?.favoriteLinks && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Favorite Links</h3>
                <div className="space-y-2">
                  {touristSite.favoriteLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-blue-600 hover:text-blue-800 text-sm"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Similar Items */}
        {similarItems.length > 0 && (
          <div className="mt-12 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Other {item.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarItems.map((similarItem) => (
                <Link
                  key={similarItem.id}
                  to={`/details/${similarItem.id}`}
                  className="block group"
                >
                  <div className="bg-gray-50 rounded-lg overflow-hidden group-hover:shadow-md transition-shadow">
                    <div className="aspect-video bg-gray-200">
                      <img
                        src={similarItem.primaryImage}
                        alt={similarItem.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-gray-900 group-hover:text-green-600 transition-colors">
                        {similarItem.name}
                      </h3>
                      <div className="flex items-center text-gray-600 text-sm mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        <span>{similarItem.state}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default DetailPage;