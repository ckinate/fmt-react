// hooks/useEmailVerification.ts
import { useMutation } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/toastContext';
import { verifyEmailCode } from '../services/apiSimulation';
import { clearSignupData } from '../store/slices/authSlice';




export const useEmailVerification = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: verifyEmailCode,
    onSuccess: (data) => {
      console.log('Email verification successful:', data);
      showToast('Email verified successfully!', 'success');
      
      // If user data is returned, set it in the store
        if (data.user) {
          // Here you get the user details and token and dispatch
       // dispatch(setUser(data.user));
      }
      
      // Clear signup data from store
      dispatch(clearSignupData());
      
      // Navigate to dashboard or login
      navigate('/dashboard');
    },
    onError: (error: Error) => {
      console.error('Email verification failed:', error.message);
      showToast(`Verification failed: ${error.message}`, 'error');
    },
  });
};