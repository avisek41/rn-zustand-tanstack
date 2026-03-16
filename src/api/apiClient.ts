import { AuthTokens, tokenStorage } from './tokenStorage';
import BASE_URL from '../configs/baseUrl';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type Primitive = string | number | boolean;

type QueryParams = Record<string, Primitive | undefined | null>;

type ApiRequestConfig = {
  endpoint: string;
  method?: HttpMethod;
  body?: unknown;
  headers?: Record<string, string>;
  params?: QueryParams;
  skipAuth?: boolean;
  baseURL?: string;
};

type ApiError = Error & {
  status: number;
  data?: unknown;
};

const REFRESH_ENDPOINT = 'refresh-token';

let refreshAccessTokenPromise: Promise<string | null> | null = null;

const normalizeBaseUrl = (baseURL: string) =>
  baseURL.endsWith('/') ? baseURL.slice(0, -1) : baseURL;

const buildUrl = (baseURL: string, endpoint: string, params?: QueryParams) => {
  const normalizedBaseUrl = normalizeBaseUrl(baseURL);
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = new URL(`${normalizedBaseUrl}${normalizedEndpoint}`);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, String(value));
      }
    });
  }

  return url.toString();
};

const parseJsonSafely = async (response: Response) => {
  const text = await response.text();
  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};

const createApiError = (
  status: number,
  message: string,
  data?: unknown,
): ApiError => {
  const error = new Error(message) as ApiError;
  error.status = status;
  error.data = data;
  return error;
};

const asRecord = (value: unknown): Record<string, unknown> | null => {
  if (!value || typeof value !== 'object') {
    return null;
  }

  return value as Record<string, unknown>;
};

const readTokenByKeys = (
  source: Record<string, unknown> | null,
  keys: string[],
) => {
  if (!source) {
    return null;
  }

  for (const key of keys) {
    const value = source[key];
    if (typeof value === 'string' && value.length > 0) {
      return value;
    }
  }

  return null;
};

const extractTokens = (payload: unknown): AuthTokens | null => {
  const root = asRecord(payload);
  const nestedData = asRecord(root?.data);
  const nestedTokens = asRecord(root?.tokens);
  const nestedToken = asRecord(root?.token);

  const accessToken =
    readTokenByKeys(root, ['accessToken', 'access_token']) ??
    readTokenByKeys(nestedData, ['accessToken', 'access_token']) ??
    readTokenByKeys(nestedTokens, ['accessToken', 'access_token']) ??
    readTokenByKeys(nestedToken, ['accessToken', 'access_token']);

  const refreshToken =
    readTokenByKeys(root, ['refreshToken', 'refresh_token']) ??
    readTokenByKeys(nestedData, ['refreshToken', 'refresh_token']) ??
    readTokenByKeys(nestedTokens, ['refreshToken', 'refresh_token']) ??
    readTokenByKeys(nestedToken, ['refreshToken', 'refresh_token']);

  if (!accessToken || !refreshToken) {
    return null;
  }

  return { accessToken, refreshToken };
};

const extractAccessToken = (payload: unknown) => {
  const root = asRecord(payload);
  const nestedData = asRecord(root?.data);
  const nestedTokens = asRecord(root?.tokens);
  const nestedToken = asRecord(root?.token);

  return (
    readTokenByKeys(root, ['accessToken', 'access_token']) ??
    readTokenByKeys(nestedData, ['accessToken', 'access_token']) ??
    readTokenByKeys(nestedTokens, ['accessToken', 'access_token']) ??
    readTokenByKeys(nestedToken, ['accessToken', 'access_token'])
  );
};

const extractRefreshToken = (payload: unknown) => {
  const root = asRecord(payload);
  const nestedData = asRecord(root?.data);
  const nestedTokens = asRecord(root?.tokens);
  const nestedToken = asRecord(root?.token);

  return (
    readTokenByKeys(root, ['refreshToken', 'refresh_token']) ??
    readTokenByKeys(nestedData, ['refreshToken', 'refresh_token']) ??
    readTokenByKeys(nestedTokens, ['refreshToken', 'refresh_token']) ??
    readTokenByKeys(nestedToken, ['refreshToken', 'refresh_token'])
  );
};

const refreshAccessToken = async (baseURL: string) => {
  if (!refreshAccessTokenPromise) {
    refreshAccessTokenPromise = (async () => {
      const refreshToken = tokenStorage.getRefreshToken();
      if (!refreshToken) {
        console.log('[API] Refresh skipped: refresh token not found.');
        return null;
      }

      console.log('[API] Refresh token request started.');
      console.log('[API] Refresh token endpoint:', buildUrl(baseURL, REFRESH_ENDPOINT));

      const response = await fetch(buildUrl(baseURL, REFRESH_ENDPOINT), {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${refreshToken}`,
        },
        body: JSON.stringify({
          refreshToken,
          refresh_token: refreshToken,
        }),
      });

      if (!response.ok) {
        console.log('[API] Refresh token request failed with status:', response.status);
        tokenStorage.clearTokens();
        return null;
      }

      const payload = await parseJsonSafely(response);
      const nextAccessToken = extractAccessToken(payload);
      const nextRefreshToken = extractRefreshToken(payload) ?? refreshToken;

      if (!nextAccessToken) {
        console.log('[API] Refresh token response missing access token.');
        return null;
      }

      tokenStorage.setTokens({
        accessToken: nextAccessToken,
        refreshToken: nextRefreshToken,
      });
      console.log('[API] Refresh token request succeeded. New access token stored.');
      return nextAccessToken;
    })().finally(() => {
      refreshAccessTokenPromise = null;
    });
  }

  return refreshAccessTokenPromise;
};

const toFetchHeaders = (
  headers?: Record<string, string>,
  accessToken?: string | null,
) => {
  const mergedHeaders: Record<string, string> = {
    Accept: 'application/json',
    ...headers,
  };

  if (!mergedHeaders['Content-Type']) {
    mergedHeaders['Content-Type'] = 'application/json';
  }

  if (accessToken) {
    mergedHeaders.Authorization = `Bearer ${accessToken}`;
  }

  return mergedHeaders;
};

const shouldSerializeBody = (method: HttpMethod) =>
  method !== 'GET' && method !== 'DELETE';

export const apiRequest = async <TResponse>({
  endpoint,
  method = 'GET',
  body,
  headers,
  params,
  skipAuth = false,
  baseURL = BASE_URL,
}: ApiRequestConfig): Promise<TResponse> => {
  const normalizedBaseURL = normalizeBaseUrl(baseURL);

  const request = async (accessTokenOverride?: string | null) => {
    const accessToken =
      accessTokenOverride ?? (skipAuth ? null : tokenStorage.getAccessToken());

    const response = await fetch(buildUrl(normalizedBaseURL, endpoint, params), {
      method,
      headers: toFetchHeaders(headers, accessToken),
      body: shouldSerializeBody(method) ? JSON.stringify(body ?? {}) : undefined,
    });

    return response;
  };

  let response = await request();

  if (!skipAuth && response.status === 401) {
    console.log('[API] Received 401. Attempting access token refresh.');
    const refreshedToken = await refreshAccessToken(normalizedBaseURL);
    if (refreshedToken) {
      console.log('[API] Retrying original request with refreshed access token.');
      response = await request(refreshedToken);
    } else {
      console.log('[API] Refresh attempt failed. Original request will return 401.');
    }
  }

  const payload = await parseJsonSafely(response);

  if (!response.ok) {
    throw createApiError(
      response.status,
      `API request failed with status ${response.status}`,
      payload,
    );
  }

  return payload as TResponse;
};
