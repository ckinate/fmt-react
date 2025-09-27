import { useNavigate } from "react-router-dom";
import bgImage from '../assets/Images/cultureAndTourismPhoto.jpg';
import vissionImage from '../assets/Images/VissionImage.png'
import aboutImage from '../assets/Images/AboutImage.png'
import { ArrowRight, MapPin } from "lucide-react";
import featureSiteImage from '../assets/Images/FeatureSite.png'
import featureSiteImage1 from '../assets/Images/FeatureSite1.jpg'
import featureSiteImage2 from '../assets/Images/FeatureSite2.png'
import professionalImage from '../assets/Images/Featureprof.jpg'
import professionalImage1 from '../assets/Images/FeatureProf1.png'
import professionalImage2 from '../assets/Images/FeatureProf2.jpg'
import partnerImage from '../assets/Images/PartnerImage.jpg';

interface TouristSite {
  id: number;
  name: string;
  imageUrl: string;
  description: string;
  location: string;
}
interface Professional {
  id: number;
  name: string;
  role: string;
  location: string;
  sector: string;
  imageUrl: string;
}
interface Partner {
  id: number;
  name: string;
  imageUrl: string;
}




export default function HomePage() {
    const navigate = useNavigate();
  

    const mockTouristSites: TouristSite[] = [
  {
    id: 1,
    name: 'Obudu Cattle Ranch',
    location: 'Cross River State, Nigeria',
    description: 'The resort is found on the Obudu Plateau, close to the Cameroon border in the Northeastern part of Cross River State.',
    imageUrl: `${featureSiteImage}`,
  },
  {
    id: 2,
    name: 'Ikogosi Warm Springs',
    location: 'Ekiti State, Nigeria',
    description: 'Ikogosi Warm Springs is a tourist attraction where a warm spring and a cold spring meet and flow side-by-side.',
    imageUrl: `${featureSiteImage1}`,
  },
  {
    id: 3,
    name: 'National Theatre',
    location: 'Lagos State, Nigeria',
    description: 'The National Arts Theatre is the primary centre for the performing arts in Nigeria, located in Iganmu, Lagos.',
    imageUrl: `${featureSiteImage2}`,
  },
    ];
    
    const mockProfessionals: Professional[] = [
  {
    id: 1,
    name: 'Jane Okoro',
    role: 'Photographer',
    location: 'Lagos, Nigeria',
    sector: 'Audio Visual, Multimedia and Photography Sector',
    imageUrl: `${professionalImage}`,
  },
  {
    id: 2,
    name: 'Ireti Bakare',
    role: '2D Animator',
    location: 'Lagos, Nigeria',
    sector: 'Audio Visual, Multimedia and Photography Sector',
    imageUrl: `${professionalImage1}`,
  },
  {
    id: 3,
    name: 'Daniel Joshua',
    role: 'Actor',
    location: 'Abuja, Nigeria',
    sector: 'Audio Visual, Multimedia and Photography Sector',
    imageUrl: `${professionalImage2}`,
  },
    ];

    // Mock data for partner logos
const mockPartners: Partner[] = [
  // Using a placeholder image that looks similar to the one in the design
  { id: 1, name: 'Nigeria Tourism', imageUrl: `${partnerImage}` },
  { id: 2, name: 'Nigeria Tourism', imageUrl: `${partnerImage}` },
  { id: 3, name: 'Nigeria Tourism', imageUrl: `${partnerImage}` },
  { id: 4, name: 'Nigeria Tourism', imageUrl: `${partnerImage}` },
  { id: 5, name: 'Nigeria Tourism', imageUrl: `${partnerImage}` },
  { id: 6, name: 'Nigeria Tourism', imageUrl: `${partnerImage}` },
];
    
  return (
   <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
           backgroundImage: `url(${bgImage})`
          }}
        >
          {/* <div className="absolute inset-0 bg-black bg-opacity-40"></div> */}
        </div>
        
        <div className="relative z-10 text-center text-white px-4">
  <h1 className="text-xl md:text-4xl font-semibold mb-4 tracking-normal leading-tight">
    PROUDLY SHAPING CULTURE
  </h1>

  <p className="text-base md:text-xl mb-8 max-w-xl mx-auto font-light leading-relaxed">
    Nigeria is unmistakable. Nigeria is unlimited. Nigeria is everywhere
  </p>

  <button
    onClick={() => navigate('/explore')}
    className="bg-green-500 text-white px-18 py-2 rounded-md text-base md:text-lg  font-medium hover:bg-emerald-700 transition duration-300 ease-in-out transform hover:scale-105"
  >
    Explore
  </button>
</div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <p className="font-bold mb-4 text-[44px] leading-[100%] " style={{ color: '#00AB3A' }}>OUR VISION</p>
                <p className="text-gray-700 leading-relaxed"  style={{ font:'Poppins' }}>
                  Our vision is to position Nigeria as a leading influence and a global powerhouse of creative expression and cultural exchange. Accelerating the transformation of the arts, culture and creative economy into a primary force for economic growth and inclusive prosperity.
                </p>
              </div>
              
              <div>
                <h2 className="text-[44px] font-bold  mb-4" style={{ color: '#00AB3A' }}>OUR MISSION</h2>
                <p className="text-gray-700 leading-relaxed" style={{ font:'Poppins' }}>
                  Our mission is to fully unlock the potential of Nigeria's diverse cultural heritage through investments, partnerships, and initiatives that inspire and transform both individuals and the collective creative economy to achieve accelerated growth, innovation, employment, and global recognition.
                </p>
              </div>
            </div>
            
            <div className="flex justify-center">
              {/* <div className="w-80 h-80 bg-gradient-to-br from-emerald-400 to-emerald-700 rounded-lg shadow-2xl flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-6xl font-bold mb-2">🇳🇬</div>
                  <div className="text-xl font-semibold">NIGERIA</div>
                </div>
              </div> */}
              <img src={vissionImage} alt="Vission" className="w-[626px] h-[551px]" />
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 " style={{ background: '#007929' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">200+</div>
              <div className="text-sm">Partners</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-sm">Tourist Sites</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-sm">Partners</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-sm">UNESCO Heritage Site</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">5,000+</div>
              <div className="text-sm">Spoken Languages</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
               <img src={aboutImage} alt="About" className="w-[621px] h-[551px]" />
            
            <div>
              <h2 className="text-3xl font-bold mb-6"  style={{ color: '#00AB3A' }}>ABOUT US</h2>
              <p className="text-gray-700 leading-relaxed mb-6 font-[500]">
                Lorem ipsum dolor sit amet consectetur. Cras vitae commodo euismod dolor vitae elementum ut leo faucibus dui ut sed molestie. Elit vitae orci faucibus magna integer nec eleifend. Eran nunc velit vitae ornare vel aliquam mauris tellus cursus viverra. Facilisis vehicula erat diam mauris tempor gravida urna fermentum. Vulputate id sit in donec a venenatis dapibus lectus. Lobortis suspendisse bibendum eu et convallis. Erat eget phasellus auctor fuil. Lectus non consequat adipiscing sit elit dignissim mauris scelerisque.
              </p>
              <p className="text-gray-700 leading-relaxed mb-8 font-[500]">
                Consequat nulla quis lacinia faucibus et consectetur. Tincidunt tristique vivamus nullam suscipit massa habitant. Aliquam at arcu vel egestas consequat mauris lacinia adipiscing vel aliquam mauris tellus cursus viverra. Facilisis vehicula erat diam mauris tempor. Vulputate quis nibh diam enim massa risus. Urna et feugiat pharetra id sit vel in sagittis ut. Nibh quis et lacinia quam. Quisque facilisis in nunc cursus ullamcorper.
              </p>
              <button 
                onClick={() => navigate('/about')}
                className="bg-emerald-600 text-white px-6 py-3 rounded-md hover:bg-emerald-700 transition-colors"
                style={{ background: '#00AB3A' }}>
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tourist Sites */}
         <section className="bg-gray-50 py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
        <div className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: '#00AB3A' }}>
            FEATURED TOURIST SITES
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500">
            Discover some of the most breathtaking destinations across the country.
          </p>
        </div>

    
        <div className="mt-12 grid gap-8 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 ">
          {mockTouristSites.map((site) => (
           
            <div
              key={site.id}
              className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="w-full h-48 overflow-hidden">
                <img
                  src={site.imageUrl}
                  alt={site.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-800">{site.name}</h3>
                <div className="flex items-center text-gray-500 mt-2">
                  <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                  <span className="text-sm">{site.location}</span>
                </div>
                <p className="text-gray-600 mt-4 text-sm flex-grow">
                  {site.description}
                </p>
                <a
                  href="#"
                  className="text-green-600 font-semibold mt-4 inline-flex items-center group-hover:text-green-700"
                >
                  View Details
                  <ArrowRight className="h-4 w-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* "View More" Button */}
        <div className="mt-12 text-center">
          <button
            type="button"
            className="inline-block bg-green-600 text-white font-bold py-3 px-8 rounded-md text-lg hover:bg-green-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            View More
          </button>
        </div>
      </div>
    </section>

      {/* Featured Professionals */}
        <section className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-green-600 tracking-wide uppercase">
            Featured Professionals
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Meet some of the talented creative professionals in the country
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockProfessionals.map((professional) => (
            <div key={professional.id} className="bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden flex flex-col">
              <img
                src={professional.imageUrl}
                alt={`Profile of ${professional.name}`}
                className="w-full h-80 object-cover"
              />
              <div className="p-6 flex flex-col flex-grow gap-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{professional.name}</h3>
                  <p className="text-gray-500">{professional.role}</p>
                </div>
                <div className="bg-gray-100 text-gray-700 text-xs py-1.5 px-3 rounded-full self-start">
                  {professional.sector}
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  {/* Using lucide-react MapPin icon */}
                  <MapPin size={16} className="text-gray-500" />
                  <span>{professional.location}</span>
                </div>
                <div className="mt-auto">
                  <a href="#" className="font-semibold text-green-600 hover:text-green-700 flex items-center gap-2 transition-colors">
                    View Profile
                    {/* Using lucide-react ArrowRight icon */}
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="mt-16 text-center">
          <button
            type="button"
            className="px-8 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all"
          >
            View More
          </button>
        </div>
      </div>
    </section>

      {/* Partners Section */}
           <section className="bg-white py-12 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-green-600 tracking-wider uppercase">
              Some of Our Partners
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-md text-gray-500">
              Lorem ipsum dolor sit amet consectetur. Molestie ac quis tortor cras nec.
            </p>
          </div>

        
          <div className="flex  justify-center items-center gap-8 lg:gap-12">
            {mockPartners.map((partner) => (
              <div key={partner.id} className="p-4 bg-white rounded-lg border border-gray-200">
                 <img
                    src={partner.imageUrl}
                    alt={partner.name}
                    className="h-44 w-auto" // Set height, width will auto-adjust
                 />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
