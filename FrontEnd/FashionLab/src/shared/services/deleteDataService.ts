export const deleteDataService = async <T>(url: string): Promise<T> => {
  try {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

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
      method: 'DELETE',
      headers,
      credentials: 'include',
    });

    if (!response.ok) throw new Error(`Error al realizar la solicitud: ${response.status}`);

    const data: T = await response.json();
    return data;
  } catch (error) {
    console.error('Error enviado los datos: ', error);
    throw error;
  }
};
