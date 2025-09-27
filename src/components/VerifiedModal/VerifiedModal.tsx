import React from 'react';
import { CheckCircle, X } from 'lucide-react';


interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description: string;
  buttonText: string;
  onButtonClick: () => void;
  showCloseButton?: boolean;
}

const VerifiedModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  buttonText,
  onButtonClick,
  showCloseButton = true
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-auto relative">
        {/* Close button */}
        {showCloseButton && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        )}
        
        {/* Modal content */}
        <div className="px-8 py-12 text-center">
          {/* Success icon */}
          <div className="mb-6 flex justify-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
          
          {/* Title */}
          <h2 className="text-xl font-semibold text-gray-900 mb-3">
            {title}
          </h2>
          
          {/* Description */}
          <p className="text-gray-600 text-sm mb-8 leading-relaxed">
            {description}
          </p>
          
          {/* Action button */}
          <button
            onClick={onButtonClick}
            className="w-full bg-green-600 text-white font-medium py-3 px-6 rounded-lg hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
};

// Example usage components
const EmailVerificationExample: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const handleProceedToDashboard = () => {
    // Here you would use React Router to navigate
    // navigate('/dashboard');
    console.log('Navigating to dashboard...');
    setIsModalOpen(false);
  };

  return (
    <div className="p-8">
      <h3 className="text-lg font-semibold mb-4">Email Verification Example</h3>
      <button
        onClick={() => setIsModalOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
      >
        Show Email Verified Modal
      </button>
      
      <VerifiedModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="E-mail verified"
        description="Your email has been verified. You can now proceed to your dashboard"
        buttonText="Proceed to dashboard"
        onButtonClick={handleProceedToDashboard}
      />
    </div>
  );
};

const SubmissionSuccessExample: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const handleOkClick = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="p-8">
      <h3 className="text-lg font-semibold mb-4">Submission Success Example</h3>
      <button
        onClick={() => setIsModalOpen(true)}
        className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
      >
        Show Submission Success Modal
      </button>
      
      <VerifiedModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Submitted successfully"
        description="Your form has been submitted successfully. Thank you for your submission."
        buttonText="Ok"
        onButtonClick={handleOkClick}
      />
    </div>
  );
};

const AccountCreatedExample: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const handleGetStarted = () => {
    // Navigate to onboarding or main app
    console.log('Getting started...');
    setIsModalOpen(false);
  };

  return (
    <div className="p-8">
      <h3 className="text-lg font-semibold mb-4">Account Created Example</h3>
      <button
        onClick={() => setIsModalOpen(true)}
        className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
      >
        Show Account Created Modal
      </button>
      
      <VerifiedModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Account created"
        description="Your account has been created successfully. Welcome to our platform!"
        buttonText="Get started"
        onButtonClick={handleGetStarted}
      />
    </div>
  );
};


















