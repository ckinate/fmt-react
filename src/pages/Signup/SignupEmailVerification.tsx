import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Lock } from "lucide-react";
import { useSelector } from 'react-redux';
import { useEmailVerification } from "../../hooks/useEmailVerification";
import type { RootState } from "../../store";


const SignupEmailVerification = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState(['', '', '', '', '', '']);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const [searchParams] = useSearchParams(); // Hook to extract query parameters
  
  // Get signup data from Redux
//   const signupData = useSelector(selectSignupData);
//     const isEmailVerificationPending = useSelector(selectIsEmailVerificationPending);
    const { signupData, isEmailVerificationPending} = useSelector((state: RootState) => state.auth);
  
  // Use the email verification hook
    const verifyCodeMutation = useEmailVerification();
     // Extract token from URL query parameter
  const token = searchParams.get('q'); // Gets the value of 'q' parameter

  // Redirect if no signup data exists
  useEffect(() => {
    if (!signupData || !isEmailVerificationPending) {
      console.log('No signup data found, redirecting to signup');
      navigate('/signup');
      return;
    }
  }, [signupData, isEmailVerificationPending, navigate]);

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) return; // Only allow single digit
    
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value !== '' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && code[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleContinue = async () => {
    const verificationCode = code.join('');
    
    if (verificationCode.length === 6 && signupData?.email) {
      verifyCodeMutation.mutate({
        email:token || "", // signupData.email,
        code: verificationCode
      });
    }
  };

  const handleResendCode = () => {
    // You can implement resend logic here
    // This would typically call another API endpoint
    console.log('Resending code to:', signupData?.email);
    // For now, just show a message
    alert(`Resending verification code to ${signupData?.email}`);
  };

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const isCodeComplete = code.every(digit => digit !== '');
  const isLoading = verifyCodeMutation.isPending;

  // Show loading or error state if no signup data
  if (!signupData || !isEmailVerificationPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p>Redirecting to signup...</p>
        </div>
      </div>
    );
  }

  // Extract display name based on account type
  const getDisplayName = () => {
    if (signupData.fullName) return signupData.fullName;
    if (signupData.companyName) return signupData.companyName;
    if (signupData.touristSiteName) return signupData.touristSiteName;
    if (signupData.professionalBodyName) return signupData.professionalBodyName;
    return 'User';
  };

  return (
    <div className="min-h-screen">
      <div className="mt-[200px] flex items-center justify-center px-4 sm:px-6 py-6 sm:py-8 lg:py-12">
        <div className="w-full max-w-sm sm:max-w-md lg:max-w-[626px] rounded-lg border border-[#D0D5DD] mx-auto">
          {/* Main Content */}
          <div className="p-6 sm:p-8">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full flex items-center justify-center">
                <Lock className="w-8 h-8 text-[#00ab3a]" />
              </div>
            </div>

            {/* Title and Description */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2 font-poppins">
                Please Enter Verification Code
              </h2>
              <p className="text-gray-600 mb-2 font-poppins">
                Hi {getDisplayName()}, we've sent a 6-digit verification code to{' '}
                <span className="font-medium text-gray-900">{signupData.email}</span>
              </p>
              <p className="text-sm text-gray-500 font-poppins">
                Enter the code below to verify your account
              </p>
            </div>

            {/* Code Input Fields */}
            <div className="flex justify-center space-x-3 mb-8">
              {code.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => { inputRefs.current[index] = el; }}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  disabled={isLoading}
                  className="w-12 h-12 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              ))}
            </div>

            {/* Verify Button */}
            <div className="mb-6">
              <button
                onClick={handleContinue}
                disabled={!isCodeComplete || isLoading}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                  isCodeComplete && !isLoading
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center font-poppins">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Verifying...
                  </span>
                ) : (
                  'Verify Email'
                )}
              </button>
            </div>

            {/* Footer Links */}
            <div className="text-center space-y-4">
              <div className="mt-6 text-center space-y-2 text-sm font-poppins">
                Didn't receive the code?{" "}
                <button 
                  onClick={handleResendCode}
                  disabled={isLoading}
                  className="text-green-600 hover:text-green-700 font-medium transition-colors disabled:opacity-50"
                >
                  Resend Code
                </button>
              </div>
              
              <div>
                <Link 
                  to="/login" 
                  className="text-[#00ab3a] text-sm hover:underline transition-colors font-poppins"
                >
                  Back to login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupEmailVerification;