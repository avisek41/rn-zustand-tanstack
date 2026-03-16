import {
    UseMutationOptions,
    UseMutationResult,
    useMutation,
  } from '@tanstack/react-query';
  import { apiRequest } from '../../api';
import { ENDPOINTS } from 'api/endPoints';


  export type LoginPayload = {
    email: string;
    password: string;
  };

  export type LoginResponse = {
    accessToken: string;
    refreshToken: string;
  };

  const login = (payload: LoginPayload) => {
    return apiRequest<LoginResponse>({
      endpoint: ENDPOINTS.LOGIN,
      method: 'POST',
      body: payload,
    });
  };

  export const useLoginMutation = (
    options?: UseMutationOptions<LoginResponse, Error, LoginPayload>,
  ): UseMutationResult<LoginResponse, Error, LoginPayload> => {
    return useMutation({
      mutationFn: payload => {
        return login(payload);
      },
      ...options,
    });
  };