import { useEffect } from 'react';
import aboutImage from '../../assets/Images/AboutImage1.png'
import { useLocation } from 'react-router-dom';
import aboutMinistryImage from '../../assets/Images/AboutMinistryImage.jpg'
import Dest2030Image from '../../assets/Images/D2030.png'
import BolaTinibu from '../../assets/Images/BolaTinubu.jpg'
import HannaMusa from '../../assets/Images/HannahMusa.jpg'
// Mock data for leadership team
const leadershipTeam = [
  {
    id: 1,
    name: "Bola Ahmed Tinubu (GCFR)",
    position: "President of the Federal Republic of Nigeria",
    image: `${BolaTinibu}`,
    quote: "We must let our data speak for us. We must publish verified data assets locally and share them globally. This will enable international benchmarking and strengthen Nigeria's standing on the world stage."
  },
  {
    id: 2,
    name: "Barr. Hannatu Musa Musawa",
    position: "Minister of Art, Culture, Tourism and the Creative Economy",
    image: `${HannaMusa}`,
    quote: "We have laid the foundation for a reimagined creative and tourism landscape, one that is data-driven, inclusive, and globally competitive."
  }
];

// Mock data for partners
const partners = [
  {
    id: 1,
    name: "Cavista Holdings",
    description: "Cavista Holdings is an Africa-focused global investment and holdings company that believes business is a force for good. They make strategic investments and build organisations that create lasting value and transform lives.",
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop",
    website: "https://www.cavistaholdings.com"
  },
  {
    id: 2,
    name: "National Bureau of Statistics",
    description: "National Bureau of Statistics (NBS) is the official statistical agency of the Federal Government of Nigeria, responsible for collecting, analyzing, and disseminating statistical data on all aspects of Nigeria's economy, society, and population. Under the Federal Ministry of Budget and Economic Planning, NBS plays a critical role in Nigeria's development ecosystem by producing reliable and timely statistics that support transparency, accountability, and data-driven governance.",
    logo: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200&h=100&fit=crop",
    website: "https://www.nigerianstat.gov.ng"
  },
  {
    id: 3,
    name: "Viisaus",
    description: "Strategic consulting partner helping to build organizations that create lasting value.",
    logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop",
    website: "https://www.viisaus.com"
  },
  {
    id: 4,
    name: "BigWin",
    description: "Technology partner focused on creating innovative solutions for the creative economy.",
    logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=100&fit=crop",
    website: "https://www.bigwin.org"
  }
];

const About = () => {
     const location = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
   }, [location.pathname]); 
    return(
          <div className="min-h-screen bg-white">
      {/* Hero Section - ABOUT D30 */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${aboutImage})`,
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-[72px] font-bold mb-6 font-bebas-neue">ABOUT D30</h1>
          </div>
        </div>
      </section>

      {/* D30 Platform Description */}
       <section className="py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-4">
          {/* D30 Platform Description */}
          <div className="max-w-[1240px] mx-auto text-center mb-12">
            <p className="text-[#475367] text-base leading-relaxed font-normal font-poppins  text-[24px] text-justify">
              The D30 Platform is Nigeria's national data intelligence system for the cultural, creative, and tourism 
              sectors. Developed by the Ministry of Art, Culture, Tourism, and the Creative Economy, D30 provides real-time 
              mapping, analytics, and reporting to support inclusive, evidence-based Policy and decision making. 
              Through D30, policymakers, investors, practitioners, and development partners gain access to insights 
              that illuminate sector dynamics, identify funding gaps, monitor programme outcomes, and enable the 
              sharing of promising practices across the economy. Built for scale, the platform aggregates verified data on 
              enterprises, training institutions, entrepreneurship, cultural assets, tourism sites, projects, and public-private 
              interventions across all 36 states and the FCT.
            </p>
          </div>

          {/* Destination 2030 Nigeria Image */}
          <div className="text-center mb-12">
            <img 
              src={Dest2030Image} 
              alt="Destination 2030 Nigeria"
              className="w-full max-w-[1240px] mx-auto rounded-lg shadow-lg"
            />
          </div>

          {/* D30 Vision and Mission */}
          <div className=" rounded-lg  max-w-[1240px]">
            <div className="bg-gray-50 grid md:grid-cols-2 gap-12 ">
              <div>
                <h3 className="text-[44px]  text-success font-bold mb-6 font-bebas-neue pl-6">D30 VISION</h3>
                <p className="leading-relaxed font-poppins text-[18px] pl-6 text-justify">
                  The D30 Platform envisions becoming the central intelligence hub for Nigeria's cultural, creative, and tourism 
                  sectors, powering inclusive and sustainable growth through real-time data, strategic insights, and coordinated national 
                  action. It aims to position Nigeria as a global leader in data-driven cultural policymaking, unlocking new opportunities for 
                  talent, investment, and innovation across every region of the country.
                </p>
              </div>
              <div>
                <h3 className="text-[44px] font-bold mb-6 font-bebas-neue text-success">D30 MISSION</h3>
                <p className="leading-relaxed font-poppins text-[18px] text-justify">
                  The mission of the D30 Platform is to collect, organise, and disseminate high quality, actionable data that strengthens 
                  policy and decision making across the creative and tourism value chains. By providing deep insights into trends, gaps, 
                  and opportunities, D30 empowers government, investors, ecosystem players, and development partners to design 
                  evidence-based interventions that drive measurable impact, promote accountability, and amplify the visibility of Nigeria's 
                  cultural assets, creative talents, and tourism potential on the global stage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the Ministry */}
      <section className="py-20 bg-white">
        <div className="max-w-[1240px] mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-[44px] font-bold text-success mb-8 font-bebas-neue">ABOUT THE MINISTRY</h2>
              <p className="text-gray-700 leading-relaxed mb-8 font-poppins text-[18px]">
                The Federal Ministry of Art, Culture, Tourism and the Creative Economy(FMACTCE) was created on 23rd October, 2024 after a merger between the
                defunct Federal Ministry of Art, Culture and the Creative Economy and Federal Ministry of Tourism by President Bola Ahmed Tinubu. The Ministry will serve as a
                beacon of hope and progress in the realization of the Renewed Hope Agenda of his administration. The creative economy in Nigeria has long thrived
                independently, but with the inception of the Ministry, a new era of government support and guidance has emerged. The Ministry is dedicated to bridging the gap
                by offering updated policy guides that adapt to the cultural and technological shifts sweeping across Africa and the global stage. FMACTCE is not just a
                Ministry; it is a catalyst for innovation, growth, and the empowerment of Nigeria vibrant cultural and creative sector.
              </p>
            </div>
            <div>
              <img 
                src={aboutMinistryImage} 
                alt="Ministry Activities"
                className="w-full rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* Ministry Vision and Mission */}
          <div className="grid md:grid-cols-2 gap-12 mt-16">
            <div>
              <h3 className="text-[44px] font-bold text-success  font-bebas-neue mb-4">THE MINISTRY'S VISION</h3>
              <p className="text-gray-700 leading-relaxed font-poppins text-[18px]">
                To promote the development of Nigeria's culture, Tourism, and creative economy as a viable resource for economic 
                diversification while enhancing the country's cultural legacy to be a world renowned centre for creativity, innovation and 
                cultural expression.
              </p>
            </div>
            <div>
              <h3 className="text-[44px] font-bold text-success  font-bebas-neue mb-4">THE MINISTRY'S MISSION</h3>
              <p className="text-gray-700 leading-relaxed font-poppins text-[18px]">
                To create an enabling environment that encourages artistic excellence, promotes diversity and creativity, preserves 
                Nigeria's cultural heritage and facilitates economic diversification through creative economy, wealth creation 
                and value addition.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
       <section className="py-20 bg-white">
      <div className="max-w-[1240px] mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-[44px] font-bold text-green-600 mb-4 tracking-wider">
            LEADERSHIP
          </h2>
        </div>
        
        {/* Leadership Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-[1226px] mx-auto h-[768px]">
              <div className='w-[593px] h-[768px] p-[24px] bg-gray-50'>
                <div className='w-[545px] h-[584px] '>
                  <img 
                    src={BolaTinibu} 
                    alt="Bola Tinubu"
                    className="w-[545px] h-[501px] object-fill rounded-lg"
                  />
                  <div className='mt-3'>
                       <h3 className="text-[22px] font-bold text-gray-900 mb-2 leading-tight text-center ">
                     Bola Ahmed Tinubu (GCFR)
                  </h3>
                <p className="text-[16px] font-medium text-gray-600 mb-6 leading-snug text-center">
                  President of the Federal Republic of Nigeria
                </p>
                  </div>
                 

                </div>

                <div className="px-4 text-center">
                  <p className="text-[14px] text-gray-700 italic leading-relaxed">
                    “We must let our data speak for us. We must publish verified data assets locally and share them globally. This will enable international benchmarking and strengthen Nigeria’s standing on the world stage.”
                  </p>
                </div>
                
              </div>

              <div className='w-[593px] h-[768px] p-[24px] bg-gray-50'>
                  <div className='w-[545px] h-[584px] '>
                  <img 
                    src={HannaMusa} 
                    alt="Barr. Hannatu Musa Musawa"
                    className="w-[545px] h-[501px] object-fill rounded-lg"
                  />
                  <div className='mt-3'>
                       <h3 className="text-[22px] font-bold text-gray-900 mb-2 leading-tight text-center ">
                     Barr. Hannatu Musa Musawa
                  </h3>
                <p className="text-[16px] font-medium text-gray-600 mb-6 leading-snug text-center">
                 Minister of Art, Culture, Tourism and the Creative Economy
                </p>
                  </div>
                 

                </div>

                <div className="px-4 text-center">
                  <p className="text-[14px] text-gray-700 italic leading-relaxed">
                   “We have laid the foundation for a reimagined creative and tourism landscape, one that is data driven, inclusive, and globally competitive.”
                  </p>
                </div>

              </div>
        </div>
        
      </div>
    </section>

      {/* Partners Section */}
       <section className="py-20 bg-[#F7F9FC]">
  <div className="max-w-[1240px] mx-auto px-4">
    <div className="text-center mb-16">
      <h2 className="text-[44px] font-bold text-success mb-4 font-bebas-neue">OUR PARTNERS</h2>
    </div>

    <div className="grid md:grid-cols-2 gap-8">
      {/* Partner 1: Cavista Holdings */}
      <div className="bg-white rounded-lg p-8 flex flex-col justify-between h-full">
        <div className="mb-6 flex flex-col items-start">
          <img 
            src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop" 
            alt="Cavista Holdings"
            className="h-[171px] w-[171px] object-contain"
          />
        </div>
        <p className="text-gray-600 mb-6 leading-relaxed text-[18px] font-poppins">
          Cavista Holdings is an Africa-focused global investment and holdings company that believes business is a force for good. They make strategic investments and build organisations that create lasting value and transform lives.
        </p>
        <div className="mt-auto">
          <a href="https://www.cavistaholdings.com" target='_blank' rel='noopener noreferrer' className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-success-50 transition-colors">
            Visit website
          </a>
        </div>
      </div>

      {/* Partner 2: National Bureau of Statistics */}
      <div className="bg-white rounded-lg p-8 flex flex-col justify-between h-full">
        <div className="mb-6 flex flex-col items-start">
          <img 
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200&h=100&fit=crop" 
            alt="National Bureau of Statistics"
            className="h-[150px] w-[180px] object-contain"
          />
        </div>
        <p className="text-gray-600 mb-6 leading-relaxed text-[18px] font-poppins">
          National Bureau of Statistics (NBS) is the official statistical agency of the Federal Government of Nigeria, responsible for collecting, analyzing, and disseminating statistical data on all aspects of Nigeria's economy, society, and population...
        </p>
        <div className="mt-auto">
          <a href="https://www.nigerianstat.gov.ng" target='_blank' rel='noopener noreferrer' className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-success-50 transition-colors">
            Visit website
          </a>
        </div>
      </div>

      {/* Partner 3: Viisaus */}
      <div className="bg-white rounded-lg p-8 flex flex-col justify-between h-full">
        <div className="mb-6 flex flex-col items-start">
          <img 
            src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop" 
            alt="Viisaus"
            className="h-[140px] w-[160px] object-contain"
          />
        </div>
        <p className="text-gray-600 mb-6 leading-relaxed text-[18px] font-poppins">
          Strategic consulting partner helping to build organizations that create lasting value.
        </p>
        <div className="mt-auto">
          <a href="https://www.viisaus.com" target='_blank' rel='noopener noreferrer' className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-success-50 transition-colors">
            Visit website
          </a>
        </div>
      </div>

      {/* Partner 4: BigWin */}
      <div className="bg-white rounded-lg p-8 flex flex-col justify-between h-full">
        <div className="mb-6 flex flex-col items-start">
          <img 
            src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=100&fit=crop" 
            alt="BigWin"
            className="h-[160px] w-[180px] object-contain"
          />
        </div>
        <p className="text-gray-600 mb-6 leading-relaxed text-[18px] font-poppins">
          Technology partner focused on creating innovative solutions for the creative economy.
        </p>
        <div className="mt-auto">
          <a href="https://www.bigwin.org" target='_blank' rel='noopener noreferrer' className="inline-block bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-success-50 transition-colors">
            Visit website
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

    </div>
    )
}

export default About
