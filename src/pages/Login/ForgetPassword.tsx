import { useState } from "react"
import { Mail, Lock, Menu, X } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"


const ForgetPassword = () => {
    const [email, setEmail] = useState('')
      const navigate = useNavigate();

    
     const handleSubmit = () => {
    console.log('Password reset requested for:', email)
         // Handle form submission here
          navigate("/emailVerification");
  }
  return (
      <div className="min-h-screen ">
          <div className="mt-[200px] flex items-center justify-center px-4 sm:px-6 py-6 sm:py-8 lg:py-12">
              <div className="w-full max-w-sm  sm:max-w-md lg:max-w-[626px]  bg-white rounded-lg border border-gray-200 mx-auto">
                  <div className="p-6 sm:p-8">
                      <div className="text-center mb-6 sm:mb-8">
                          {/* Lock Icon */}
                          <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#00ab3a] rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                              <Lock className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                          </div>
                          {/* Heading */}
                          <h1 className="text-[32px] sm:text-2xl font-semibold text-[#101928] mb-2 sm:mb-3">
                              Forgot Your Password?
                          </h1>
                          {/* Subtitle */}
                          <p className="text-[#667185] text-base leading-relaxed">
                              Kindly enter your email. We'll send you a password reset link.
                           </p>
                      </div>
                      
                      {/* Form */}
                      <div className="space-y-6">
                          <div className="space-y-2">
                              <label htmlFor="email" className="block text-[#101928] font-medium text-sm"> Email Address <span className="text-[#d42620]">*</span></label>
                              <div className="relative">
                                  <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" className="w-full pl-4 pr-12 h-11 sm:h-12 border border-[#d0d5dd] rounded-md focus:border-[#00ab3a] focus:ring-2 focus:ring-[#00ab3a] focus:ring-opacity-20 focus:outline-none transition-colors text-sm sm:text-base" />
                                     <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#667185]" />
                              </div>
                              
                          </div>
                          <button onClick={handleSubmit} className="w-full h-11 sm:h-12 bg-[#00ab3a] hover:bg-[#009c35] text-white font-medium rounded-md transition-colors text-sm sm:text-base" >  Send Reset Code </button>
                              <div className="text-center">
                                 <Link to="/login" className="text-[#00ab3a] text-sm hover:underline transition-colors"> back to login</Link>
                              </div>
                       </div>
                  </div>
                  
              </div>
              
         </div>
          
     </div>
  )
}

export default ForgetPassword