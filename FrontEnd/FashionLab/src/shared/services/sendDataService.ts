export const sendDataService = async <T>(
  url: string,
  payload: object,
  isFormData?: boolean
): Promise<T> => {
  try {
    const headers: HeadersInit = {};
    if (!isFormData) {
      headers['Content-Type'] = 'application/json';
    }

    // Adjunta token de autenticación si existe
    const token = localStorage.getItem('authToken');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // Normaliza URL para usar el proxy del backend cuando sea relativa
    const isAbsolute = /^https?:\/\//i.test(url);
    const isApiPrefixed = url.startsWith('/api/v1');
    const normalizedUrl = isAbsolute
      ? url
      : (isApiPrefixed ? url : `/api/v1/${url.replace(/^\/+/, '')}`);

    const response = await fetch(normalizedUrl, {
      method: 'POST',
      headers,
      credentials: 'include',
      body: isFormData ? (payload as FormData) : JSON.stringify(payload),
    });

    // Si la respuesta no es OK, intenta leer texto para propagar mensaje útil
    if (!response.ok) {
      const errorText = await safeReadText(response);
      throw new Error(errorText || `Error al realizar la solicitud: ${response.status}`);
    }

    // Intenta parsear JSON solo si hay contenido y el tipo es JSON
    const contentType = response.headers.get('content-type') || '';
    const hasBody = await hasResponseBody(response);
    if (hasBody && contentType.includes('application/json')) {
      const json = await safeReadJson<T>(response);
      return json as T;
    }

    // Sin cuerpo o no-JSON: devuelve undefined como T (llamador decide)
    return undefined as T;
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error(String(error));
  }
};

// Helpers para parseo seguro
const safeReadJson = async <T>(response: Response): Promise<T | undefined> => {
  try {
    return (await response.clone().json()) as T;
  } catch {
    return undefined;
  }
};

const safeReadText = async (response: Response): Promise<string | undefined> => {
  try {
    return await response.clone().text();
  } catch {
    return undefined;
  }
};

// Detecta si la respuesta tiene cuerpo (Content-Length > 0 o transferencia chunked)
const hasResponseBody = async (response: Response): Promise<boolean> => {
  const contentLength = response.headers.get('content-length');
  if (contentLength && Number(contentLength) > 0) return true;
  const text = await safeReadText(response);
  return Boolean(text && text.length > 0);
};
