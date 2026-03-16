import { useAuthStore } from '../store/auth.store';

export const useIsLoggedIn = () => useAuthStore(state => state.isLoggedIn);
export const useLogin = () => useAuthStore(state => state.login);
export const useLogout = () => useAuthStore(state => state.logout);
export const useResetAuth = () => useAuthStore(state => state.resetAuth);

export { useRegisterMutation } from './mutations/useRegisterMutation';
export { useLoginMutation } from './mutations/useLoginMutation';
export { useGetUserByIdQuery } from './queries/useGetUserByIdQuery';