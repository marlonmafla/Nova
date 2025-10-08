export const getDataService = async <T>(endpointOrUrl: string): Promise<T> => {
  let controller;
  controller = new AbortController();
  const signal = controller.signal;

  // Normaliza para usar siempre el proxy del backend
  const isAbsolute = /^https?:\/\//i.test(endpointOrUrl);
  const isApiPrefixed = endpointOrUrl.startsWith('/api/v1');
  const normalizedUrl = isAbsolute
    ? endpointOrUrl
    : (isApiPrefixed
        ? endpointOrUrl
        : `/api/v1/${endpointOrUrl.replace(/^\/+/, '')}`);

  try {
    const response = await fetch(normalizedUrl, {
      signal,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) throw new Error(`Error al realizar la solicitud: ${response.status}`);

    controller = null;
    const data: T = await response.json();
    return data;
  } catch (error) {
    console.error('Error al obtener los datos: ', error);
    throw error;
  }
};
