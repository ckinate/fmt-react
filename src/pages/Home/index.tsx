import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import featureSiteImage from '../../assets/Images/FeatureSite.png'
import featureSiteImage1 from '../../assets/Images/FeatureSite1.jpg'
import featureSiteImage2 from '../../assets/Images/FeatureSite2.png'
import professionalImage from '../../assets/Images/Featureprof.jpg'
import professionalImage1 from '../../assets/Images/FeatureProf1.png'
import professionalImage2 from '../../assets/Images/FeatureProf2.jpg'
import partnerImage from '../../assets/Images/PartnerImage.jpg';
import bgImage from  "../../assets/Images/HeroBgroundImag.png"
import vissionImage from '../../assets/Images/VisionImage1.png'
import aboutImage from '../../assets/Images/AboutImage1.png'



import { useState } from "react";

import { motion } from "framer-motion";
//import missionImage from '../../assets/Images/MissionImage.jpg';
import type { StatisticData } from "../../types/StatisticData ";
import { childSlideUpVariants, fadeInUpVariants, parentSlideUpVariants } from "../../components/Animation";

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

// const statisticsData = [
//   {
//     id: 1,
//     value: "200+",
//     label: "Partners"
//   },
//   {
//     id: 2,
//     value: "10,000+",
//     label: "Tourist Sites"
//   },
//   {
//     id: 3,
//     value: "10,000+",
//     label: "Unesco Heritage Site"
//   },
//   {
//     id: 4,
//     value: "5,000+",
//     label: "Spoken Languages"
//   }
// ];
const statisticsData: StatisticData[] = [
  {
    id: 1,
    value: 200,
    suffix: "+",
    label: "Partners"
  },
  {
    id: 2,
    value: 1000,
    suffix: "+",
    label: "Tourist Sites"
  },
  {
    id: 3,
    value: 10000,
    suffix: "+",
    label: "Unesco Heritage Site"
  },
  {
    id: 4,
    value: 5000,
    suffix: "+",
    label: "Spoken Languages"
  }
];

const Home = () => {
   const [currentIndex, setCurrentIndex] = useState(0);
    const navigate = useNavigate();
  
  // This is use on mobile view for Partner section to show the Images
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === mockPartners.length - 1 ? 0 : prevIndex + 1
    );
  };
  
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? mockPartners.length - 1 : prevIndex - 1
    );
  };

  // Function to handle navigation to Explore page with Tourist Sites filter
  const handleViewMoreTouristSites = () => {
    navigate('/explore', { 
      state: { 
        filterCategory: 'Tourist Sites' 
      } 
    });
  };

  // Function to handle navigation to Explore page with Professionals filter
  const handleViewMoreProfessionals = () => {
    navigate('/explore', { 
      state: { 
        filterCategory: 'Media Houses Professionals' 
      } 
    });
  };

  // Filter tourist sites to display 
  // const FeatureTouristSites = mockTouristSites.filter(
  //   (item) => item.category === 'Tourist Sites' 
  // ).slice(0, 3).sort((a,b)=> parseInt(b.id)- parseInt(a.id));

  // Filter professional to display 
  // const FeatureProfessional: Professional[] = mockData.filter(isProfessional).slice(0,3);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${bgImage})`
          }}
        />

        {/* Black Overlay */}
        <div className="absolute inset-0 bg-black opacity-60" />

        {/* Content */}
        <motion.div 
          initial="hidden" 
          whileInView="visible" 
         
          viewport={{once:false, amount:0.4}} 
          className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto"
        >
          <motion.h1 
          
            className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[64px] font-semibold mb-4 tracking-normal leading-tight font-bebas-neue"
          >
            PROUDLY SHAPING CULTURE
          </motion.h1>

          <motion.p 
           
            className="text-sm sm:text-base md:text-lg lg:text-xl mb-6 sm:mb-8 mx-auto font-poppins leading-relaxed max-w-2xl"
          >
            Nigeria is unmistakable. Nigeria is unlimited. Nigeria is everywhere
          </motion.p>

          <button
            onClick={() => navigate('/explore')}
            className="bg-success font-poppins text-white px-6 sm:px-8 md:px-12 lg:px-18 py-2 sm:py-3 rounded-md text-sm sm:text-base font-medium hover:bg-success-50 transition duration-300 ease-in-out transform hover:scale-105"
          >
            Explore
          </button>
        </motion.div> 
      </section>

      {/* About Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            
            initial="hidden" 
            whileInView="visible" 
            viewport={{once:false, amount:0.4}}  
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center"
          >
            {/* Image Container */}
            <motion.div className="relative w-fit h-fit mx-auto lg:mx-0 order-2 lg:order-1" variants={fadeInUpVariants}>
              {/* Green Background - Responsive */}
              <div className="absolute bg-green-600 w-[250px] h-[200px] sm:w-[350px] sm:h-[280px] md:w-[400px] md:h-[320px] lg:w-[500px] lg:h-[400px] mt-14 sm:mt-20 md:mt-24 lg:mt-28 ml-2 sm:ml-3 md:ml-4 z-0" />

              {/* Image - Responsive */}
              <img
                src={aboutImage}
                alt="About"
                className="relative w-[278px] h-[335px] sm:w-[389px] sm:h-[469px] md:w-[445px] md:h-[537px] lg:w-[556px] lg:h-[671px] z-10 object-cover"
              />
            </motion.div>

            {/* Text Content */}
            <motion.div  className="order-1 lg:order-2 text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-bebas-neue font-bold mb-4 sm:mb-6 text-success">
                ABOUT D30
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base md:text-lg lg:text-[20px] font-poppins max-w-[579px] text-justify mx-auto lg:mx-0">
                The D30 Platform is Nigeria's national data intelligence system for the cultural, creative, and tourism sectors. Developed by the Ministry of Art, Culture, Tourism, and the Creative Economy, D30 provides real time mapping, analytics, and reporting to support inclusive, evidence-based Policy and decision making.
                Through D30, policymakers, investors, practitioners, and development partners gain access to insights that illuminate sector dynamics, identify funding gaps,monitor programme outcomes, and enable the strategic growth of Nigeria creative economy.
              </p>
              <button
                onClick={() => navigate('/about')}
                className="bg-success text-white px-4 sm:px-6 py-2 sm:py-3 rounded-md hover:bg-success-50 transition duration-300 ease-in-out transform hover:scale-105 font-poppins text-sm sm:text-base"
              >
                Learn More
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="max-w-[1240px] mx-auto px-4">
          {/* Section Header */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
           
            viewport={{once:false, amount:0.4}} 
            className="text-center mb-8 sm:mb-12 md:mb-16"
          >
            <motion.h2 
            
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-bold text-green-500 font-bebas-neue mb-4"
            >
              WHAT WE BELIEVE
            </motion.h2>
          </motion.div>

          {/* Cards Container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-[1226px] mx-auto">
            {/* D30 Vision Card */}
            <div className="w-full max-w-[593px] h-auto p-4 sm:p-6 lg:p-[24px] bg-gray-50 mx-auto">
              <div className="w-full max-w-[545px] mx-auto">
                <img 
                  src={vissionImage}
                  alt="Vision background"
                  className="w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[400px] xl:h-[501px] object-cover rounded-lg"
                />
                <motion.div 
                  initial="hidden" 
                  whileInView="visible" 
                  
                  viewport={{once:false, amount:0.4}}  
                  className="mt-3 sm:mt-4"
                >
                  <motion.h3 
                   
                    className="text-xl sm:text-2xl md:text-3xl lg:text-[44px] font-bold mb-2 sm:mb-3 md:mb-4 leading-tight font-bebas-neue text-success"
                  >
                    D30 VISION
                  </motion.h3>
                  <motion.p 
                   
                    className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-[20px] tracking-[-0.32px] text-justify font-medium mb-4 sm:mb-6 leading-relaxed font-poppins"
                  >
                    The D30 Platform envisions becoming the central intelligence hub for Nigeria cultural, creative, and tourism sectors, powering inclusive and sustainable growth through real time data, strategic insights, and coordinated national action. It aims to position Nigeria as a global leader in data driven cultural policymaking,unlocking new opportunities for talent, investment, and innovation across every region of the country.
                  </motion.p>
                </motion.div>
              </div>
            </div>

            {/* D30 Mission Card */}
            <div className="w-full max-w-[593px] h-auto p-4 sm:p-6 lg:p-[24px] bg-gray-50 mx-auto">
              <div className="w-full max-w-[545px] mx-auto">
                <img 
                  src={vissionImage}
                  alt="Mission background"
                  className="w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[400px] xl:h-[501px] object-cover rounded-lg"
                />
                <motion.div 
                  initial="hidden" 
                  whileInView="visible" 
                 
                  viewport={{once:false, amount:0.4}} 
                  className="mt-3 sm:mt-4"
                >
                  <motion.h3 
                   
                    className="text-xl sm:text-2xl md:text-3xl lg:text-[44px] leading-tight font-bold mb-2 sm:mb-3 md:mb-4 font-bebas-neue text-success"
                  >
                    D30 MISSION
                  </motion.h3>
                  <motion.p 
                   
                    className="text-gray-700 text-sm sm:text-base md:text-lg lg:text-[20px] tracking-[-0.32px] text-justify font-medium mb-4 sm:mb-6 leading-relaxed font-poppins"
                  >
                    The mission of the D30 Platform is to collect, organize, and disseminate high quality, actionable data that strengthens policy and decision making across the creative and tourism value chains. By providing deep insights into trends, gaps,and opportunities, D30 empowers government, investors, ecosystem players,and development partners to design smarter policies, allocate resources more effectively, promote accountability, and amplify the visibility of Nigeria cultural assets, creative talents, and tourism potential on the global stage.
                  </motion.p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tourist Sites */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div  
            initial="hidden" 
            whileInView="visible" 
          
            viewport={{once:false, amount:0.4}} 
            className="text-center mb-8 sm:mb-12"
          >
            <motion.h2  
              variants={childSlideUpVariants} 
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-bebas-neue text-success tracking-tight"
            >
              FEATURED TOURIST SITES
            </motion.h2>
            <motion.p  
              variants={childSlideUpVariants} 
              className="mt-2 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base text-gray-500 font-poppins px-4"
            >
              Discover some of the most breathtaking destinations across the country.
            </motion.p>
          </motion.div>

          <div className="mt-8 sm:mt-12 grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {mockTouristSites.map((site) => (
              <div 
                key={site.id} 
                className="bg-[#F9FAFB] flex flex-col group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 p-4 sm:p-6 lg:p-[24px] h-auto sm:h-[450px] lg:h-[526px]"
              >
                {/* Image Container */}
                <div className="w-full h-[200px] sm:h-[250px] lg:h-[304px]"> 
                  <img  
                    src={site.imageUrl} 
                    alt={site.name}  
                    className="w-full h-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-105" 
                  /> 
                </div>

                {/* Content Section */}
                <div className="mt-3 flex flex-col flex-grow">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 font-poppins line-clamp-2">{site.name}</h3>
                    <div className="flex items-center text-gray-500 mt-2">
                      <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span className="text-sm font-poppins line-clamp-1">{site.location}</span>
                    </div>
                    <p className="text-gray-600 mt-3 sm:mt-4 text-sm flex-grow font-poppins line-clamp-3"> 
                      {site.description} 
                    </p>
                  </div>

                  {/* Bottom section */}
                  <div className="text-left mt-4 sm:mt-auto">
                    <Link 
                      to={`/tourist-site/${site.id}`} 
                      className="text-success font-semibold inline-flex items-center group-hover:text-success-50 font-poppins text-sm sm:text-base"
                    >
                      View Details
                      <ArrowRight className="h-4 w-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* "View More" Button */}
          <div className="mt-8 sm:mt-12 text-center">
            <button
              type="button"
              onClick={handleViewMoreTouristSites}
              className="inline-block bg-success font-poppins text-white font-bold py-2 sm:py-3 px-6 sm:px-8 rounded-md text-base sm:text-lg hover:bg-success-50 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              View More
            </button>
          </div>
        </div>
      </section>

      {/* Featured Professionals */}
      <section className="bg-white py-12 sm:py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div  
            initial="hidden" 
            whileInView="visible" 
            variants={parentSlideUpVariants} 
            viewport={{once:false, amount:0.4}} 
            className="text-center mb-8 sm:mb-12"
          >
            <motion.h2  
              variants={childSlideUpVariants} 
              className="text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-bebas-neue text-success tracking-wide uppercase"
            >
              Featured Professionals
            </motion.h2>
            <motion.p  
              variants={childSlideUpVariants} 
              className="mt-2 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base text-gray-600 font-poppins px-4"
            >
              Meet some of the talented creative professionals in the country
            </motion.p>
          </motion.div>

          <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {mockProfessionals.map((professional) => (
              <div 
                key={professional.id} 
                className="bg-[#F9FAFB] flex flex-col group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 p-4 sm:p-6 lg:p-[24px] h-auto sm:h-[450px] lg:h-[526px]"
              >
                {/* Image Container - Centered and responsive */}
                <div className="w-full bg-white flex justify-center items-center py-6 sm:py-8 lg:py-12">
                  <div className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] lg:w-[150px] lg:h-[150px]"> 
                    <img  
                      src={professional.imageUrl} 
                      alt={professional.name}  
                      className="w-full h-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-105" 
                    /> 
                  </div>
                </div>

                {/* Content Section */}
                <div className="mt-2 sm:mt-3 flex flex-col flex-grow">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 font-poppins line-clamp-2">{professional.name}</h3>
                    <p className="text-gray-500 font-poppins text-base sm:text-lg mt-1 sm:mt-2 line-clamp-1">{professional.role}</p>
                    <div className="bg-gray-100 text-gray-700 text-xs font-poppins py-1.5 px-3 rounded-full w-fit mt-2"> 
                      {professional.sector}
                    </div>
                    <div className="flex items-center text-gray-500 mt-2">
                      <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                      <span className="text-sm font-poppins line-clamp-1">{professional.location}</span>
                    </div>
                  </div>

                  {/* Bottom section */}
                  <div className="text-left mt-4 sm:mt-auto">
                    <Link 
                      to={`/professional/${professional.id}`} 
                      className="text-success font-semibold inline-flex items-center group-hover:text-success-50 font-poppins text-sm sm:text-base"
                    >
                      View Profile
                      <ArrowRight className="h-4 w-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View More Button */}
          <div className="mt-12 sm:mt-16 text-center">
            <button
              type="button"
              onClick={handleViewMoreProfessionals}
              className="px-6 sm:px-8 py-2 sm:py-3 font-poppins bg-success text-white font-semibold rounded-lg shadow-md hover:bg-success-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all text-sm sm:text-base"
            >
              View More
            </button>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 lg:gap-16 text-center">
            {statisticsData.map((stat) => (
              <div key={stat.id}>
                <div className="text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-bold mb-1 sm:mb-2 font-bebas-neue text-green-500">
                  {stat.value}
                </div>
                <div className="text-sm sm:text-base md:text-lg lg:text-[20px] font-poppins text-gray-700">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="bg-gray-50 py-8 sm:py-12 md:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            variants={parentSlideUpVariants} 
            viewport={{once:false, amount:0.4}} 
            className="text-center mb-8 sm:mb-12"
          >
            <motion.h2  
              variants={childSlideUpVariants} 
              className="font-extrabold text-success tracking-wider uppercase text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-bebas-neue"
            >
              Our Partners
            </motion.h2>
          </motion.div>

          {/* Desktop View - Original Layout */}
          <div className="hidden lg:flex justify-center items-center gap-6 xl:gap-8 2xl:gap-12 flex-wrap">
            {mockPartners.map((partner) => (
              <div key={partner.id} className="p-3 xl:p-4 bg-white rounded-lg border border-gray-200">
                <img
                  src={partner.imageUrl}
                  alt={partner.name}
                  className="h-[120px] w-[220px] xl:h-[160px] xl:w-[295px] rounded-bl-lg object-contain" 
                />
              </div>
            ))}
          </div>

          {/* Tablet View - 2 columns */}
          <div className="hidden md:grid lg:hidden grid-cols-2 gap-6 max-w-2xl mx-auto">
            {mockPartners.map((partner) => (
              <div key={partner.id} className="p-4 bg-white rounded-lg border border-gray-200">
                <img
                  src={partner.imageUrl}
                  alt={partner.name}
                  className="h-[120px] w-full object-contain mx-auto" 
                />
              </div>
            ))}
          </div>

          {/* Mobile View - Carousel */}
          <div className="md:hidden relative">
            <div className="flex justify-center items-center">
              {/* Left Arrow */}
              {mockPartners.length > 1 && currentIndex > 0 && (
                <button
                  onClick={prevSlide}
                  className="absolute left-2 z-10 p-2 rounded-full bg-white shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
                  aria-label="Previous partner"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                </button>
              )}

              {/* Current Image */}
              <div className="p-3 sm:p-4 bg-white rounded-lg border border-gray-200 mx-8 sm:mx-12">
                <img
                  src={mockPartners[currentIndex].imageUrl}
                  alt={mockPartners[currentIndex].name}
                  className="h-32 sm:h-40 md:h-44 w-auto object-contain"
                />
              </div>

              {/* Right Arrow */}
              {mockPartners.length > 1 && currentIndex < mockPartners.length - 1 && (
                <button
                  onClick={nextSlide}
                  className="absolute right-2 z-10 p-2 rounded-full bg-white shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
                  aria-label="Next partner"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                </button>
              )}
            </div>

            {/* Dots Indicator */}
            {mockPartners.length > 1 && (
              <div className="flex justify-center mt-4 sm:mt-6 space-x-2">
                {mockPartners.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentIndex ? 'bg-green-600' : 'bg-gray-300'
                    }`}
                    aria-label={`Go to partner ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home