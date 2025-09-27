import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from '../../assets/Images/Logo 1.png'
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    
    const navLinks = [
      { path: '/explore', label: 'Explore' },
      { path: '/about', label: 'About Us' },
      { path: '/contact', label: 'Contact Us' },
    ];

    const toggleMenu = () => setMenuOpen(!menuOpen);
    const isActive = (path: string) => location.pathname === path;
    const isDisabled = false;
    
    return (
      <nav className="bg-transparent py-10 w-full relative z-50 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Single responsive navigation container */}
          <div className="bg-white rounded-full shadow-lg max-w-[1228px] mx-auto lg:h-32 lg:px-20 lg:py-6 px-6 py-4 h-20 flex items-center justify-between">
            
            {/* Logo - Always visible */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center">
                <img 
                  src={logo} 
                  alt="Logo" 
                  className="lg:w-[120px] lg:h-[60px] w-[80px] h-[40px] object-contain" 
                />
              </Link>
            </div>

            {/* Desktop Navigation - Hidden on mobile */}
            <div className="hidden lg:flex items-center justify-center flex-1 mx-8">
              <div className="flex items-center space-x-12">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative text-center transition-colors duration-200 whitespace-nowrap ${
                      isActive(link.path)
                        ? 'text-green-600 font-semibold after:absolute after:bottom-[-8px] after:left-1/2 after:-translate-x-1/2 after:w-full after:h-[3px] after:bg-green-600 after:rounded'
                        : 'text-gray-700 hover:text-emerald-600 font-medium'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Desktop Actions - Hidden on mobile */}
            <div className="hidden lg:flex items-center space-x-4 flex-shrink-0">
              <button 
                onClick={() => navigate('/login')}
                disabled={isDisabled}
                className={`px-8 py-3 rounded-full transition-colors font-medium whitespace-nowrap ${
                  isDisabled 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                    : 'text-green-600 border border-green-600 hover:bg-green-50'
                }`}
              >
                Log In
              </button>
              <button 
                onClick={() => navigate('/signup')}
                disabled={isDisabled}
                className={`px-8 py-3 rounded-full transition-colors font-medium whitespace-nowrap ${
                  isDisabled 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Mobile Menu Button - Only visible on mobile */}
            <div className="lg:hidden">
              <button 
                onClick={toggleMenu} 
                aria-label="Toggle Menu"
                className="p-2 text-gray-700 hover:text-green-600 transition-colors"
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu - Only shows when menu is open */}
        {menuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 mt-2 mx-4 sm:mx-6 lg:mx-8">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 px-6 py-4">
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <Link 
                    key={link.path}
                    to={link.path} 
                    className={`px-4 py-3 rounded-lg transition-colors text-center ${
                      isActive(link.path)
                        ? 'text-green-600 font-semibold bg-green-50'
                        : 'text-gray-700 hover:text-green-600 hover:bg-gray-50'
                    }`}
                    onClick={toggleMenu}
                  >
                    {link.label}
                  </Link>
                ))}
                
                <div className="pt-4 border-t border-gray-100 space-y-3">
                  <button 
                    onClick={() => {
                      navigate('/login');
                      toggleMenu();
                    }}
                    disabled={isDisabled}
                    className={`w-full px-6 py-3 rounded-full transition-colors font-medium ${
                      isDisabled 
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                        : 'text-green-600 border border-green-600 hover:bg-green-50'
                    }`}
                  >
                    Log In
                  </button>
                  <button 
                    onClick={() => {
                      navigate('/signup');
                      toggleMenu();
                    }}
                    disabled={isDisabled}
                    className={`w-full px-6 py-3 rounded-full transition-colors font-medium ${
                      isDisabled 
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                        : 'bg-green-600 text-white hover:bg-green-700'
                    }`}
                  >
                    Sign Up
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    )
}

export default Navigation