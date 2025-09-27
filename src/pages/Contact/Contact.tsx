import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import PhoneInputWithCountry from "../../components/PhoneInputWithCountry";
import type { Country } from "../../types/Country";
import { countries } from "../../constant/countries";

interface ContactFormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  countryCode: string;
  subject: string;
  message: string;
}
const Contact = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phoneNumber: '',
    countryCode: '+234',
    subject: '',
    message: ''
  });

  const [selectedCountry, setSelectedCountry] = useState<Country>(
    countries.find(c => c.dialCode === '+234') || countries[0]
  );



  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePhoneChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      phoneNumber: value
    }));
  };

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    setFormData(prev => ({
      ...prev,
      countryCode: country.dialCode
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Prepare data to send to backend
    const dataToSubmit = {
      ...formData,
      fullPhoneNumber: `${formData.countryCode}${formData.phoneNumber}`,
      countryInfo: {
        name: selectedCountry.name,
        code: selectedCountry.code,
        dialCode: selectedCountry.dialCode
      }
    };
    
    console.log('Form submitted:', dataToSubmit);
    // Add your form submission logic here
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-green-600 text-white py-16">
        <div className="container mx-auto px-4 text-center mt-30">
          <h1 className="text-4xl font-bold mb-4">CONTACT US</h1>
          <p className="text-lg">Get in touch with our team for inquiries, support.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">SEND US A MESSAGE</h2>
            
            <div className="space-y-6">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email address"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <PhoneInputWithCountry
                  value={formData.phoneNumber}
                  onChange={handlePhoneChange}
                  countryCode={formData.countryCode}
                  onCountryChange={handleCountrySelect}
                  selectedCountry={selectedCountry}
                  required
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Enter subject"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Enter your message"
                  rows={6}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-vertical"
                />
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-green-600 text-white py-3 px-6 rounded-md font-medium hover:bg-green-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
              >
                Send Message
              </button>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">CONTACT INFORMATION</h2>
            <p className="text-gray-600 mb-8">
              Have questions or need assistance? Our team is here to help. 
              Reach out to us using any of the contact methods below.
            </p>

            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <Mail className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Email Address</h3>
                  <p className="text-gray-600">info@minict.gov.ng</p>
                  <p className="text-gray-600">support@minict.gov.ng</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <Phone className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Phone Numbers</h3>
                  <p className="text-gray-600">+234 123 456 7890</p>
                  <p className="text-gray-600">+234 123 456 7891</p>
                </div>
              </div>

              {/* Office Address */}
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">Office Address</h3>
                  <p className="text-gray-600">
                    Block A Federal Secretariat Complex Phase II Bullet Building Shehu
                  </p>
                  <p className="text-gray-600">Shagari Way Abuja Municipal</p>
                </div>
              </div>
            </div>

           
          </div>
        </div>

        {/* Location Map */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Location On the Map</h2>
          <div className="mb-4 text-center text-gray-600">
            <p className="text-sm">Block A Federal Secretariat Complex, Shehu Shagari Way, Abuja</p>
          </div>
          <div className="w-full h-96 bg-gray-200 rounded-lg overflow-hidden shadow-inner">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.6160234567!2d7.4951000147667!3d9.057900091040912!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e75f0b1e5b30f%3A0x123456789abcdef0!2sFederal%20Secretariat%20Complex%2C%20Shehu%20Shagari%20Way%2C%20Central%20Business%20District%2C%20Abuja%2C%20Nigeria!5e0!3m2!1sen!2sng!4v1732096800000!5m2!1sen!2sng"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Federal Secretariat Complex - Block A Location"
              className="rounded-lg"
            />
          </div>
          <div className="mt-4 text-center text-sm text-gray-500">
            <p>Click the map to view in full screen or get directions</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

