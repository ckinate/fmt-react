import { useRef, useState } from "react";
import { Mail, Lock, Menu, X } from "lucide-react"
import { Link, useNavigate } from "react-router-dom";


interface EmailVerificationProps {
  onVerify?: (code: string) => void;
  onResendCode?: () => void;
  onBackToLogin?: () => void;
  userEmail?: string;
}

const EmailVerification = ({
  onVerify,
  onResendCode,
  userEmail = "your email"
}: EmailVerificationProps) => {
    const [code, setCode] = useState(['', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
     const navigate = useNavigate();
    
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
        navigate("/reset-password");
    if (verificationCode.length === 6) {
      setIsLoading(true);
      try {
        await onVerify?.(verificationCode);
      } finally {
        setIsLoading(false);
      }
    }
    };
    
     const handleResendCode = () => {
    setCode(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
    onResendCode?.();
  };

    const isCodeComplete = code.every(digit => digit !== '');
    
  return (
      <div className="min-h-screen">
          <div className="mt-[200px] flex items-center justify-center px-4 sm:px-6 py-6 sm:py-8 lg:py-12">
              <div className="w-full max-w-sm  sm:max-w-md lg:max-w-[626px]  bg-white rounded-lg border border-gray-200 mx-auto">
                  {/* Main Content */}
                    <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
                         <div className="flex justify-center mb-6">
                          <div className="mt-2 w-16 h-16  rounded-full flex items-center justify-center">
                               <Lock className=" w-[53px] h-[58px] text-green-600" />
                          </div>
                         
                      </div>
                      
                       
                  </div>
                  
                   {/* Title and Description */}
                          <div className="text-center mb-8">
                              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                  Please Enter Code
                              </h2>
                              <p className="text-gray-600">
                                    Kindly enter the code sent to {userEmail}
                                </p>
                  </div>
                  
                  {/* Code Input Fields */}
                  <div className="flex justify-center space-x-3 mb-8">
                         {code.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) =>{inputRefs.current[index] = el}}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleInputChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-12 text-center text-xl font-semibold border-2 border-gray-300 rounded-lg focus:border-green-500 focus:outline-none transition-colors"
                />
              ))}
                  </div>
                  
                  {/* Continue Button */}
                  <div className="flex justify-center">
                         <button  onClick={handleContinue}  disabled={!isCodeComplete || isLoading}   className={`w-full text-center lg:items-center lg:w-[470px] py-3 px-4 rounded-lg font-medium transition-colors ${
                     isCodeComplete && !isLoading  ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-300 text-gray-500 cursor-not-allowed' }`}>
                       {isLoading ? 'Verifying...' : 'Continue'}
                  </button>
                      
                  </div>
                 
                  {/* Footer Links */}
                  <div className="mt-6 text-center space-y-2 text-sm">
                      Didn't receive code? {""}
                      <Link to="/forgetPassword"  className="text-green-600 hover:text-green-700 font-medium transition-colors">Resend Code</Link>
                  </div>
                  
                   <div className="text-center mt-6 mb-6">
                     <Link to="/login" className="text-[#00ab3a] text-sm hover:underline transition-colors"> back to login</Link>
                     </div>
                  
                </div>
              
          </div>
      </div>
  )
}

export default EmailVerification