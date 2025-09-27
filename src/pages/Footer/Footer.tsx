import { Link } from "react-router-dom"
import footerLogo from '../../assets/Images/footerLogo.png'


const Footer = () => {
  return (
      <footer className=" text-white py-12 bg-success-100" >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo Section */}
          <div className="flex flex-col items-start space-y-4">
            <div className="flex items-center space-x-2">
               <img src={footerLogo} alt="Logo" className="w-[270px] h-[138px]" />
            
            </div>
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors cursor-pointer">
                <span className="text-xs">X</span>
              </div>
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors cursor-pointer">
                <span className="text-xs">f</span>
              </div>
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors cursor-pointer">
                <span className="text-xs">IG</span>
              </div>
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center hover:bg-emerald-500 transition-colors cursor-pointer">
                <span className="text-xs">in</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[20px] font-semibold mb-4 font-poppins">QUICK LINKS</h3>
            <ul className="space-y-2">
              <li><Link to="/explore" className="font-poppins hover:text-success-50 transition-colors ">Explore</Link></li>
              <li><Link to="/about" className=" font-poppins hover:text-success-50 transition-colors ">About Us</Link></li>
              <li><Link to="/contact" className="font-poppins  hover:text-success-50 transition-colors ">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-[20px] font-semibold mb-4 font-poppins">CONTACT INFORMATION</h3>
            <div className="space-y-2 text-sm">
              <p className="font-poppins">📧 info@fmactce.gov.ng</p>
              <p className="font-poppins">📞 +234 123 456 7890</p>
              <p className="font-poppins">📞 +234 123 456 7890</p>
              <p className="text-[16px] font-poppins">📍 Block A Federal Secretariat Complex Phase II, Idudu Building Shehu Shagari Way Abuja </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-success mt-8 pt-4 text-center text-sm font-poppins">
          <p>Copyright © 2025 Destination 2030 Nigeria. All rights reserved. Terms of Service</p>
          <p>Power by Cavista</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer