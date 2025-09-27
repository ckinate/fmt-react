import { Building, Camera, MapPin, Mountain, Star, User, Users } from "lucide-react";
import type { DatabaseItem } from "../types/DatabaseItem"


const ExploreDataCard = ({ item }: { item: DatabaseItem }) => {
    
      const getIcon = () => {
    switch (item.type) {
      case 'Tourist Sites':
        return <Mountain className="w-4 h-4" />;
      case 'Media Houses Professionals':
        return <Camera className="w-4 h-4" />;
      case 'Media Houses Companies':
        return <Building className="w-4 h-4" />;
      case 'Advertising Data':
        return <Users className="w-4 h-4" />;
      case 'Marketing Campaigns':
        return <Star className="w-4 h-4" />;
      default:
        return <User className="w-4 h-4" />;
    }
  };
  return (
   <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>
      
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          {getIcon()}
          <span className="text-xs text-gray-600 font-medium">{item.type}</span>
        </div>
        
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{item.title}</h3>
        
        {item.profession && (
          <p className="text-sm text-gray-600 mb-2">{item.profession}</p>
        )}
        
        {item.author && (
          <div className="flex items-center gap-1 mb-2">
            <User className="w-3 h-3 text-gray-500" />
            <span className="text-sm text-gray-600">{item.author}</span>
          </div>
        )}
        
        <div className="flex items-center gap-1 mb-2">
          <MapPin className="w-3 h-3 text-gray-500" />
          <span className="text-sm text-gray-600">{item.state}</span>
        </div>
        
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
        
        <div className="flex items-center justify-between">
          <button className="text-green-600 hover:text-green-700 text-sm font-medium">
            View Details →
          </button>
          {item.profession && (
            <button className="text-green-600 hover:text-green-700 text-sm font-medium">
              View Profile →
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ExploreDataCard