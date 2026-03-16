import {
  UseQueryOptions,
  UseQueryResult,
  useQuery,
} from '@tanstack/react-query';
import { apiRequest } from '../../api';
import { ENDPOINTS } from 'api/endPoints';

export type UserById = {
  _id: string;
  name?: string;
  email?: string;
};

export type GetUserByIdResponse = {
  message?: string;
  user?: UserById;
} & UserById;

const getUserById = () => {
  return apiRequest<GetUserByIdResponse>({
    endpoint: ENDPOINTS.GET_USER_BY_ID,
    method: 'GET',
  });
};

export const useGetUserByIdQuery = (
  options?: Omit<
    UseQueryOptions<GetUserByIdResponse, Error>,
    'queryKey' | 'queryFn'
  >,
): UseQueryResult<GetUserByIdResponse, Error> => {
  return useQuery({
    queryKey: ['get-user-by-id'],
    queryFn: getUserById,
    ...options,
  });
};
