import {
  UseMutationOptions,
  UseMutationResult,
  useMutation,
} from '@tanstack/react-query';
import { apiRequest } from '../../api';
import { ENDPOINTS } from 'api/endPoints';

export type RegisterPayload = {
  
  name: string;
  email: string;
  password: string;
};

export type RegisterResponse = {
  user :{
    name: string;
    id: string;
  }
};

const register = (payload: RegisterPayload) => {
  return apiRequest<RegisterResponse>({
    endpoint: ENDPOINTS.REGISTER,
    method: 'POST',
    body: payload,
  });
};

export const useRegisterMutation = (
  options?: UseMutationOptions<RegisterResponse, Error, RegisterPayload>,
): UseMutationResult<RegisterResponse, Error, RegisterPayload> => {
  return useMutation({
    mutationFn: payload => {
     // console.log("body",payload);
      // console the full url 
      return register(payload);
    },
    ...options,
  });
};
