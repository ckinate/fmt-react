import { useState } from "react";
import { Eye, EyeOff, Lock, Menu, X } from 'lucide-react';
import { Link } from "react-router-dom";


const ResetPasswordForm = () => {
     const [showPassword, setShowPassword] = useState<boolean>(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
      
    
     const handleSubmit = () => {
    // Handle form submission logic here
    console.log('Password reset submitted');
  };
  return (
      <div className="min-h-screen">
          <div className="mt-[200px] flex items-center justify-center px-4 sm:px-6 py-6 sm:py-8 lg:py-12">
              <div className="w-full max-w-md lg:max-w-[626px]">
                  <div className="rounded-lg bg-white p-6 sm:p-8  border border-gray-300 lg:max-w-[626px]">
                      {/* Lock Icon */}
                      <div className="flex justify-center mb-6">
                          <div className="flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-green-50">
                                <Lock className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
                            </div>
                      </div>
                      {/* Header */}
                      <div className="text-center mb-6 sm:mb-8">
                          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2">  Forgot Your Password?</h1>
                           <p className="text-gray-600 text-sm sm:text-base"> Enter a new password for your account </p>
                      </div>
                      {/* Form */}
                        <div className="space-y-6">
                          {/* Password Field */}
                          <div className="space-y-2">
                              <label htmlFor="password" className="block text-gray-900 font-medium text-sm">   Password <span className="text-red-600">*</span> </label>
                              <div className="relative">
                                  <input id="password" type={showPassword ? "text" : "password"} placeholder="Enter your password" className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm" />
                                   <button type="button"  onClick={() => setShowPassword(!showPassword)}  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-900 transition-colors" >  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />} </button>
                              </div>
                          </div>
                          {/* Confirm Password Field */}
                          <div className="space-y-2">
                              <label htmlFor="confirmPassword" className="block text-gray-900 font-medium text-sm"> Confirm Password <span className="text-red-600">*</span></label>
                              <div className="relative">
                                  <input id="confirmPassword" type={showConfirmPassword ? "text" : "password"} placeholder="Confirm your password" className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm" />
                                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-900 transition-colors" >  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}  </button>
                               </div>
                          </div>

                          {/* Reset Button */}
                          <button onClick={handleSubmit} className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-md transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2" > Reset Password  </button>
                          {/* Back to Login Link */}
                          <div className="text-center">
                              <Link to="/login" className="text-green-600 hover:text-green-700 text-sm font-medium transition-colors"> back to login</Link>
                          </div>

                          
                        </div>
                      
                   </div>
                  
                </div>
             
              
           </div>
          
    </div>
  )
}

export default ResetPasswordForm