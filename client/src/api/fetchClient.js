const rawBaseUrl = (
  typeof __APP_BASE_URL__ !== 'undefined' ? __APP_BASE_URL__ : 'http://localhost:5000'
).trim();
export const BASE_URL = rawBaseUrl.replace(/\/api\/?$/, '').replace(/\/+$/, '');
export const API_BASE_URL = `${BASE_URL}/api`;
export const ASSET_BASE_URL = BASE_URL;

const request = async (method, path, body, options = {}) => {
  const url = new URL(`${API_BASE_URL}${path}`, window.location.origin);
  Object.entries(options.params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, value);
  });
  const token = localStorage.getItem('hiresphere_token');
  const headers = new Headers(options.headers || {});
  if (token) headers.set('Authorization', `Bearer ${token}`);
  const isFormData = body instanceof FormData;
  if (isFormData) headers.delete('Content-Type');
  if (body !== undefined && body !== null && !isFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  const response = await fetch(url, {
    method,
    headers,
    body: body == null ? undefined : isFormData ? body : JSON.stringify(body)
  });
  if (options.responseType === 'blob') {
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw Object.assign(new Error(errorData.message || response.statusText), { response: { data: errorData, status: response.status } });
    }
    return { data: await response.blob(), headers: response.headers, status: response.status };
  }
  const data = response.status === 204 ? null : await response.json().catch(() => ({}));
  if (!response.ok) {
    throw Object.assign(new Error(data?.message || response.statusText), { response: { data, status: response.status } });
  }
  return { data, headers: response.headers, status: response.status };
};

const fetchClient = {
  get: (path, options) => request('GET', path, undefined, options),
  post: (path, body, options) => request('POST', path, body, options),
  put: (path, body, options) => request('PUT', path, body, options),
  patch: (path, body, options) => request('PATCH', path, body, options),
  delete: (path, options) => request('DELETE', path, undefined, options)
};

export const getErrorMessage = (err, fallback = 'Something went wrong. Please try again.') =>
  err?.response?.data?.message || err?.message || fallback;

export const resolveAssetUrl = (path) => {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${ASSET_BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
};

export default fetchClient;
