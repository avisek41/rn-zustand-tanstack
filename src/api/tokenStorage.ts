import { createMMKV } from 'react-native-mmkv';

const STORAGE_ID = 'secure-auth-storage';
const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';


const secureStorage = createMMKV({
  id: STORAGE_ID,

});

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export const tokenStorage = {
  setTokens: ({ accessToken, refreshToken }: AuthTokens) => {
    secureStorage.set(ACCESS_TOKEN_KEY, accessToken);
    secureStorage.set(REFRESH_TOKEN_KEY, refreshToken);
  },

  getAccessToken: () => secureStorage.getString(ACCESS_TOKEN_KEY) ?? null,

  getRefreshToken: () => secureStorage.getString(REFRESH_TOKEN_KEY) ?? null,

  hasAccessToken: () => secureStorage.contains(ACCESS_TOKEN_KEY),

  hasRefreshToken: () => secureStorage.contains(REFRESH_TOKEN_KEY),

  clearTokens: () => {
    secureStorage.remove(ACCESS_TOKEN_KEY);
    secureStorage.remove(REFRESH_TOKEN_KEY);
  },
};
