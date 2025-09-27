export interface BaseItem {
  id: string;
  category: string;
  name: string;
  images: string[]; // Array of image URLs
  primaryImage: string; // Main image for card display
  location: string;
  state: string;
  contactInfo: {
    email?: string;
    phone?: string;
    website?: string;
  };
  socialMedia: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface TouristSite extends BaseItem {
  category: 'Tourist Sites';
  description: string;
  rating?: number;
  favoriteLinks?: string[];
  amenities?: string[];
  openingHours?: string;
  entryFee?: string;
}

export interface Professional extends BaseItem {
  category: 'Media Houses Professionals' | 'Animations Database Professionals' | 
           'Film Database Professionals' | 'Photography Database Professionals' | 
           'Video Games Database Professionals' | 'Music Database Professionals';
  profession: string;
  sector: string;
  yearsOfExperience: number;
  qualifications: string[];
  skillSet: string[];
  bio?: string;
  portfolio?: string[];
}

export interface Company extends BaseItem {
  category: 'Media Houses Companies' | 'Animations Database Companies' | 
           'Film Database Companies' | 'Music Database Companies';
  companyType: string;
  description: string;
  foundedYear?: number;
  employees?: string;
  services?: string[];
  clients?: string[];
}

export interface Campaign extends BaseItem {
  category: 'Marketing Campaigns';
  campaignType: string;
  description: string;
  client: string;
  duration: string;
  budget?: string;
  objectives: string[];
  results?: string[];
}

export interface AdvertisingData extends BaseItem {
  category: 'Advertising Data';
  adType: string;
  description: string;
  targetAudience: string;
  platform: string;
  performance?: {
    impressions?: number;
    clicks?: number;
    conversions?: number;
  };
}

export interface MultimediaDistribution extends BaseItem {
  category: 'Multimedia Distribution';
  distributionType: string;
  description: string;
  platforms: string[];
  contentTypes: string[];
  reach?: string;
}

export interface TVFilm extends BaseItem {
  category: 'TV & Films';
  mediaType: 'TV Show' | 'Movie' | 'Documentary' | 'Series';
  description: string;
  genre: string[];
  releaseDate?: string;
  duration?: string;
  cast?: string[];
  director?: string;
  producer?: string;
}

export interface PhotographyAsset extends BaseItem {
  category: 'Photography Database Assets';
  assetType: string;
  description: string;
  photographer: string;
  resolution: string;
  fileFormat: string;
  license: string;
  tags: string[];
}

export interface VideoGameAsset extends BaseItem {
  category: 'Video Games Database Lifecycle';
  gameTitle: string;
  description: string;
  developer: string;
  publisher: string;
  platform: string[];
  genre: string[];
  releaseDate?: string;
  rating?: string;
}

export type DatabaseItem = TouristSite | Professional | Company | Campaign | 
                          AdvertisingData | MultimediaDistribution | TVFilm | 
                          PhotographyAsset | VideoGameAsset;

// Type guards
export const isTouristSite = (item: DatabaseItem): item is TouristSite => 
  item.category === 'Tourist Sites';

export const isProfessional = (item: DatabaseItem): item is Professional => 
  ['Media Houses Professionals', 'Animations Database Professionals', 
   'Film Database Professionals', 'Photography Database Professionals',
   'Video Games Database Professionals', 'Music Database Professionals'].includes(item.category);

export const isCompany = (item: DatabaseItem): item is Company => 
  ['Media Houses Companies', 'Animations Database Companies', 
   'Film Database Companies', 'Music Database Companies'].includes(item.category);

// Helper function to get display title
export const getDisplayTitle = (item: DatabaseItem): string => {
  return item.name;
};

// Helper function to get display description
export const getDisplayDescription = (item: DatabaseItem): string => {
  if ('description' in item) return item.description;
  if ('bio' in item) return item.bio || '';
  return '';
};