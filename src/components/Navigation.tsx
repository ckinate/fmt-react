import { Link, useNavigate } from "react-router-dom";
import logo from '../assets/Images/Logo 1.png'



export default function Navigation() {
  const navigate = useNavigate();
  


  return (
    <nav className="bg-white shadow-sm py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
    <Link to="/" className="flex items-center space-x-2.5">
      
    <img src={logo} alt="Logo" className="w-[157px] h-[80px]" />
    </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/explore" className="text-gray-700 hover:text-emerald-600 transition-colors w-[90px] h-[39px]">Explore</Link>
            <Link to="/about" className="text-gray-700 hover:text-emerald-600 transition-colors w-[90px] h-[39px]">About Us</Link>
            <Link to="/contact" className="text-gray-700 hover:text-emerald-600 transition-colors w-[90px] h-[39px]">Contact Us</Link>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button 
            onClick={() => navigate('/login')}
             
            className="px-4 py-2 text-emerald-600 border border-emerald-600 rounded-md hover:bg-emerald-50 transition-colors "
            >
              Log In
            </button>
            <button 
                onClick={() => navigate('/signup')}
              className="px-4 py-2 bg-green-500  text-white rounded-md hover:bg-emerald-700 transition-colors "
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
