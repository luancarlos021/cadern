const STRAPI_URL = process.env.STRAPI_API_URL || 'http://strapi:1337/api';
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

interface FetchOptions {
  path: string;
  urlParamsObject?: any;
  options?: RequestInit;
}

export async function fetchAPI({ path, urlParamsObject = {}, options = {} }: FetchOptions) {
  try {
    // Inicializa os headers básicos
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    // Adiciona o token APENAS se ele existir nas variáveis de ambiente
    if (STRAPI_TOKEN) {
      headers['Authorization'] = `Bearer ${STRAPI_TOKEN}`;
    }

    const mergedOptions = {
      ...options,
      headers,
    };

    // Construção da URL com parâmetros
    const baseUrl = `${STRAPI_URL}${path}`;
    const url = new URL(baseUrl);

    Object.keys(urlParamsObject).forEach((key) =>
      url.searchParams.append(key, urlParamsObject[key])
    );

    const response = await fetch(url.toString(), mergedOptions);

    // if (!response.ok) {
    //   console.error(`API Error: ${response.status} - ${response.statusText}`);
    //   throw new Error(`API call failed: ${response.statusText}`);
    // }

    return await response.json();
  } catch (error) {
    console.error('FetchAPI Error:', error);
    throw error;
  }
}
