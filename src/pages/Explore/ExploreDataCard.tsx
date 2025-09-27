
//import { DatabaseItem } from "@/types/DatabaseItem";
import { Briefcase, Building,  Camera,  Gamepad2, ImageIcon, MapPin,  Mountain, Star, Target, Tv, User} from "lucide-react";

import { Link } from "react-router-dom";
import { getDisplayDescription, isProfessional, type DatabaseItem } from "../../types/DatabaseItem";



const ExploreDataCard = ({ item }: { item: DatabaseItem }) => {
    
   
  const getIcon = () => {
    switch (item.category) {
      case 'Tourist Sites':
        return <Mountain className="w-4 h-4" />;
      case 'Media Houses Professionals':
      case 'Photography Database Professionals':
      case 'Film Database Professionals':
      case 'Video Games Database Professionals':
      case 'Music Database Professionals':
      case 'Animations Database Professionals':
        return <User className="w-4 h-4" />;
      case 'Media Houses Companies':
      case 'Animations Database Companies':
      case 'Film Database Companies':
      case 'Music Database Companies':
        return <Building className="w-4 h-4" />;
      case 'Advertising Data':
        return <Target className="w-4 h-4" />;
      case 'Marketing Campaigns':
        return <Star className="w-4 h-4" />;
      case 'Multimedia Distribution':
        return <Camera className="w-4 h-4" />;
      case 'TV & Films':
        return <Tv className="w-4 h-4" />;
      case 'Photography Database Assets':
        return <ImageIcon className="w-4 h-4" />;
      case 'Video Games Database Lifecycle':
        return <Gamepad2 className="w-4 h-4" />;
      default:
        return <Briefcase className="w-4 h-4" />;
    }
  };

  const isProf = isProfessional(item);
  const detailUrl = isProf ? `/professional/${item.id}` : `/details/${item.id}`;
  const linkText = isProf ? 'View Profile →' : 'View Details →';

  const displayDescription = getDisplayDescription(item);

  // Get profession/role info for professionals
  const getProfessionInfo = () => {
    if ('profession' in item) {
      return item.profession;
    }
    if ('companyType' in item) {
      return item.companyType;
    }
    if ('campaignType' in item) {
      return item.campaignType;
    }
    if ('adType' in item) {
      return item.adType;
    }
    return null;
  };

  // Get sector/additional info
  const getSectorInfo = () => {
    if ('sector' in item) {
      return item.sector;
    }
    if ('client' in item) {
      return `Client: ${item.client}`;
    }
    if ('targetAudience' in item) {
      return `Target: ${item.targetAudience}`;
    }
    return null;
  };

  const professionInfo = getProfessionInfo();
  const sectorInfo = getSectorInfo();

  return (
  <div className="border border-[#e4e7ec] rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow duration-200">
  <div className="p-3 pb-0">
    <div className="relative h-48 rounded-lg overflow-hidden bg-gradient-to-br from-[#f9fafb] to-[#f2f4f7]">
      <img
        src={item.primaryImage}
        alt={item.name}
        className="w-full h-full object-cover"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
    </div>
  </div>
 
  <div className="p-6 pt-4">
    <div className="flex items-center gap-2 mb-2">
      {getIcon()}
      <span className="text-xs text-[#667185] font-medium">{item.category}</span>
    </div>
   
    <h3 className="font-semibold text-[#101928] mb-2 line-clamp-2">{item.name}</h3>
   
    {professionInfo && (
      <p className="text-sm text-[#667185] mb-2">{professionInfo}</p>
    )}
    {sectorInfo && (
      <p className="text-xs text-[#667185] mb-2">{sectorInfo}</p>
    )}
   
    <div className="flex items-center gap-1 mb-2">
      <MapPin className="w-4 h-4 text-[#667185]" />
      <span className="text-sm text-[#667185]">{item.state}</span>
    </div>
   
    {displayDescription && (
      <p className="text-sm text-[#667185] mb-3 line-clamp-2">{displayDescription}</p>
    )}
    
    {/* Rating for tourist sites */}
    {'rating' in item && item.rating && (
      <div className="flex items-center gap-1 mb-2">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < Math.floor(item.rating! as number) ? 'text-yellow-500 fill-current' : 'text-[#e4e7ec]'}`}
          />
        ))}
        <span className="text-sm text-[#667185] ml-1">{item.rating}</span>
      </div>
    )}
    
    {/* Years of experience for professionals */}
    {'yearsOfExperience' in item && (
      <p className="text-xs text-[#667185] mb-2">
        {item.yearsOfExperience} years experience
      </p>
    )}
   
    <div className="flex items-center justify-between">
      <Link
        to={detailUrl}
        className="text-[#00ab3a] hover:text-[#005e20] text-sm font-medium transition-colors duration-150"
      >
        {linkText}
      </Link>
    </div>
  </div>
</div>
  );
};

export default ExploreDataCard

    