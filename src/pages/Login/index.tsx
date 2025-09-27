import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { httpClient } from "../../services/httpClient";
import { useToast } from "../../context/toastContext";
import TextInput from "../../components/TextInput";
import Button from "../../components/Button";
import { Eye, EyeOff, Mail } from "lucide-react";
import type { LoginCredentials, UserRole } from "../../types/auth";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { useLoginMutation } from "../../hooks/useAuth";

interface LoginResponse {
  token: string;
}

export default function LoginPage() {
  const navigate = useNavigate();
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");
    const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false)
    const { showToast } = useToast();
  const [rememberMe, setRememberMe] = useState(true)
  const [formData, setFormData] = useState <LoginCredentials>({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState({
    email: '',
    password: ''
  })

  const location = useLocation();
  const { isAuthenticated, user,error} = useSelector((state: RootState) => state.auth);
  const loginMutation = useLoginMutation();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

   // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      const from = location.state?.from?.pathname || getDashboardPath(user.role);
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, user, navigate, location]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors({
        ...errors,
        [name]: ''
      })
    }
  }

   const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
       const isValid = validateForm();
       if (isValid) {
        // Submit the form or do something else
           console.log('Form submitted:', formData);
          loginMutation.mutate(formData);
       }
   };
  const getDashboardPath = (role: UserRole): string => {
      console.log(`The role is ${role}`)
    switch (role) {
      case 'admin':
        return '/dashboard';
      case 'professional':
        return '/dashboard';
      case 'researcher':
        return '/dashboard';
      default:
        return '/';
    }
  };
  
   const validateForm = () => {
    const newErrors = {
      email: '',
      password: ''
    }

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    setErrors(newErrors)
    return !newErrors.email && !newErrors.password
  }


  // const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   setLoading(true);
  //   try {
  //     const data = await httpClient.post<LoginResponse>("/auth/login", {
  //       email,
  //       password,
  //     });
  //     localStorage.setItem("authToken", data.token);
  //     showToast("Logged in successfully", "success");
  //     navigate("/");
  //   } catch (error: unknown) {
  //     const message = error instanceof Error ? error.message : "Login failed";
  //     showToast(message, "error");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  

  return (
    <div className="min-h-screen">
      <div className="mt-[200px] flex items-center justify-center px-4 sm:px-6 py-6 sm:py-8 lg:py-12">
        <div className="w-full max-w-sm  sm:max-w-md lg:max-w-[626px]  bg-white rounded-lg border border-gray-200 mx-auto">
          {/* Card Header */}
          <div className="text-center space-y-1 sm:space-y-2 px-4 sm:px-6 pt-6 pb-4">
             <h1 className="text-[32px] sm:text-2xl font-semibold text-gray-900">Log In</h1>
            <p className="text-base sm:text-base text-gray-500 px-2">Enter your credentials to access your account</p>
          </div>
          {/* Card Content */}
              <div className="px-4 sm:px-6 pb-6 lg:max-w-[578px] mx-auto">
                    <div className="space-y-4 sm:space-y-5">
                           {/* Email Field */}
                        <div className="relative">
                
                                 <TextInput id="email"  name="email"   type="email"  value={formData.email}
                                  onChange={handleInputChange}
                                    placeholder="Enter your email address"
                                    label="Email Address"
                                     error={errors.email}
                                      className="pr-10"
                                       required
                                     />
                
                                    <Mail className="absolute right-3 top-8 sm:top-9 lg:top-12 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>
                         
                              {/* Password Field */}
                             <div className="relative">
                                 <TextInput id="password" name="password" type={showPassword ? 'text' : 'password'} value={formData.password} onChange={handleInputChange}
                                  placeholder="Enter your password" label="Password" error={errors.password} className="pr-10" required />
                 
                                   <button   type="button"   onClick={togglePasswordVisibility}  className="absolute right-3 top-8  sm:top-9 lg:top-12 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1"  aria-label={showPassword ? 'Hide password' : 'Show password'} >
                                      {showPassword ? (<EyeOff className="h-4 w-4" /> ) : ( <Eye className="h-4 w-4" />   )}  </button>
                            </div>
                           {/* Remember Me and Forgot Password */}
                               <div className="flex flex-col space-y-3 sm:flex-row sm:items-center sm:justify-between sm:space-y-0 pt-1">
                
                                           <div className="flex items-center space-x-2">
                                                <input id="remember"  type="checkbox"  checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)}  className="w-4 h-4 accent-green-500 bg-gray-100 border-gray-300 rounded focus:ring-green-500 focus:ring-2 cursor-pointer"  />
                                         <label htmlFor="remember" className="text-gray-500 text-sm cursor-pointer"> Remember me  </label></div>
                                              <Link to="/forgetPassword"   className="text-green-500 text-sm hover:underline transition-colors text-left sm:text-right font-medium"> Forgot password?</Link>
                                        </div>
                                    {/* Submit Button */}
              <div className="pt-2">
                <button type="button" disabled={loginMutation.isPending} onClick={handleSubmit} className="w-full bg-green-500 hover:bg-green-600 active:bg-green-700 text-white rounded-lg py-2.5 sm:py-3 font-medium transition-colors text-sm sm:text-base shadow-sm hover:shadow-md"  >
                     {loginMutation.isPending ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Logining In...
                </div>
              ) : (
                'Log In'
              )}
                    </button>
              </div>
              
                               {/* Sign Up Link */}
                                   <div className="text-center text-sm text-gray-500 pt-1">
                                      Don't have an account?{' '}
                                   <Link to="/signup" className="text-green-500 hover:underline font-medium transition-colors">  Sign Up </Link>
                               </div>
              
              
                                   


                              
                     </div>
              </div>
         </div>
       </div>

    </div>
  );
}
function getDashboardPath(role: string): any {
  throw new Error("Function not implemented.");
}

