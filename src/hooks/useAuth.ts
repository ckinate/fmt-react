import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { loginApi } from "../services/apiServices";
import { loginFailure, loginStart, loginSuccess } from "../store/slices/authSlice";
import { useNavigate } from "react-router-dom";

// Custom hook for login
export const useLoginMutation = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
  
  return useMutation({
    mutationFn: loginApi,
    onMutate: () => {
      dispatch(loginStart());
    },
    onSuccess: (data) => {
        dispatch(loginSuccess(data));
        console.log(`The returning Data is ${JSON.stringify(data)}`)
         navigate('/dashboard');
    },
    onError: (error: Error) => {
        dispatch(loginFailure(error.message || 'Login failed'));
         console.log(`The returning Error is ${error.message}`)
    },
  });
};