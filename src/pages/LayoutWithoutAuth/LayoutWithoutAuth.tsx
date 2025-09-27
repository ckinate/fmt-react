import { useLocation } from "react-router-dom";
import Footer from "../Footer/Footer"
import Navigation from "../Navigation/Navigation"

interface LayoutWithoutAuthProps {
  children: React.ReactNode;
}

const LayoutWithoutAuth = ({ children }: LayoutWithoutAuthProps) => {
  const location = useLocation();
  
  // Pages that should not show footer
  const noFooterPages = ['/login', '/signup'];
  const showFooter = !noFooterPages.includes(location.pathname);
  
  // Pages with green background (like explore and contact)
  const greenBackgroundPages = ['/explore', '/contact'];
  const hasGreenBackground = greenBackgroundPages.includes(location.pathname);
  
  return (
    <div className={`min-h-screen ${hasGreenBackground ? 'bg-green-600' : 'bg-white'}`}>
      {/* Navigation positioned absolutely on top */}
      <div className="absolute top-0 left-0 right-0 z-50">
        <Navigation />
      </div>
      
      <main className="relative">
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  )
}

export default LayoutWithoutAuth