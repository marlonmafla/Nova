export const modifyDataService = async <T>(
  url: string,
  method: string,
  payload?: any
): Promise<T> => {
  try {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    // Adjunta token de autenticación si existe
    const token = localStorage.getItem('authToken');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const options: RequestInit = {
      method: method || 'PUT',
      headers,
      credentials: 'include',
    };

    if (payload != undefined) {
      options.body = JSON.stringify(payload);
    }
    // Normaliza URL para usar el proxy del backend cuando sea relativa
    const isAbsolute = /^https?:\/\//i.test(url);
    const isApiPrefixed = url.startsWith('/api/v1');
    const normalizedUrl = isAbsolute
      ? url
      : (isApiPrefixed ? url : `/api/v1/${url.replace(/^\/+/, '')}`);

    const response = await fetch(normalizedUrl, options);

    const json = await response.json();

    if (!response.ok) throw new Error(json.message);

    const data: T = json;
    return data;
  } catch (error) {
    throw error;
  }
};
