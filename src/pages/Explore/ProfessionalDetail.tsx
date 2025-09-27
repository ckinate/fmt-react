import { Link, useParams } from "react-router-dom";
import { mockDatabaseData } from "./Explore";
import { ArrowLeft, Briefcase, ChevronRight, Facebook, Home, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { isProfessional } from "../../types/DatabaseItem";



const ProfessionalDetail = () => {
  const { id } = useParams<{ id: string }>();
  const professional = mockDatabaseData.filter(isProfessional).find((item) => item.id === id);
  const otherProfessional = mockDatabaseData.filter(isProfessional).slice(0, 4);
  if (!professional) {
    return (
      <div className="bg-white min-h-screen">
        {/* Breadcrumb */}
        <div className="bg-gray-50 px-6 py-4 border-b">
          <div className="flex items-center text-gray-600 text-sm">
            <Home size={16} className="mr-2" />
            <span>Media Houses Professionals</span>
            <ChevronRight size={16} className="mx-2" />
            <span>Jeme Okoro</span>
          </div>
        </div>

        {/* Full Width Green Background */}
        <div className="bg-green-600 h-32 relative"></div>

        <div className="max-w-6xl mx-auto p-6">
          {/* Profile Header */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8 relative">
            {/* Profile Image positioned to overlap green background */}
            <div className="absolute -top-12 left-8 flex items-end">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face"
                alt="Abubakar Adam"
                className="w-24 h-24 rounded-full border-4 border-white object-cover bg-white mr-6"
              />
              <div className="pb-2">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">Abubakar Adam</h1>
                <p className="text-gray-600">TV Presenter • Media Houses</p>
              </div>
            </div>
          
            {/* Profile Content */}
            <div className="px-8 pt-20 pb-8">
              {/* Contact and Social Media Grid */}
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {/* Contact Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center text-gray-600">
                      <MapPin size={18} className="mr-3 text-gray-400" />
                      <span>Lagos, Nigeria</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Mail size={18} className="mr-3 text-gray-400" />
                      <span>abubakaradam@gmail.com</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Phone size={18} className="mr-3 text-gray-400" />
                      <span>+2348140678643</span>
                    </div>
                  </div>
                </div>

                {/* Social Media Handle */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Media Handle</h3>
                  <div className="flex space-x-4">
                    <div className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 cursor-pointer">
                      <Twitter size={20} className="text-blue-400" />
                    </div>
                    <div className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 cursor-pointer">
                      <Facebook size={20} className="text-blue-600" />
                    </div>
                    <div className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 cursor-pointer">
                      <Instagram size={20} className="text-pink-500" />
                    </div>
                    <div className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 cursor-pointer">
                      <Linkedin size={20} className="text-blue-700" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Experience and Qualifications Grid */}
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {/* Years of Experience */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Years of Experience</h3>
                  <p className="text-gray-600">15 Years</p>
                </div>

                {/* Qualifications */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Qualifications</h3>
                  <div className="space-y-2">
                    <p className="text-gray-600">Qualification 1</p>
                    <p className="text-gray-600">Qualification 2</p>
                  </div>
                </div>
              </div>

              {/* Skill Set */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Skill Set</h3>
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm">
                    Creative and Problem solving
                  </span>
                  <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm">
                    Fast processing
                  </span>
                  <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm">
                    Adaptability
                  </span>
                  <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm">
                    Research & Interviewing
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Other Media Houses Professionals */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Other Media Houses Professionals</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {otherProfessional.map((professional, index) => (
              <div key={professional.id} className="text-center group cursor-pointer">
                <div className="relative mb-4">
                  <img
                    src={professional.primaryImage}
                    alt={professional.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                  {index === 2 && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">View More</span>
                    </div>
                  )}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{professional.name}</h3>
                <p className="text-gray-600 text-sm">{professional.category}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    
    )
  }
}

export default ProfessionalDetail