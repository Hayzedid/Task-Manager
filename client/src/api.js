const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

console.log('🔗 API Configuration:', {
  VITE_API_URL: import.meta.env.VITE_API_URL,
  API_BASE_URL,
  isDev: import.meta.env.DEV,
  isProd: import.meta.env.PROD
});

export const apiRequest = async (path, options = {}) => {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const fullUrl = `${API_BASE_URL}${path}`;
  
  console.log('📤 API Request:', {
    url: fullUrl,
    method: options.method || 'GET',
    headers: { ...headers, Authorization: headers.Authorization ? '***' : undefined },
    body: options.body ? JSON.parse(options.body) : null
  });

  try {
    const response = await fetch(fullUrl, {
      ...options,
      headers
    });

    console.log('📥 API Response:', {
      url: fullUrl,
      status: response.status,
      statusText: response.statusText,
      headers: Object.fromEntries(response.headers.entries())
    });

    const payload = await response.json().catch(() => ({}));

    console.log('📦 Response Body:', payload);

    if (!response.ok) {
      const errorMsg = payload.message || 'Request failed';
      console.error('❌ API Error:', {
        url: fullUrl,
        status: response.status,
        message: errorMsg
      });
      throw new Error(errorMsg);
    }

    console.log('✅ Request Success');
    return payload;
  } catch (error) {
    console.error('💥 Fetch Error:', {
      url: fullUrl,
      error: error.message,
      name: error.name,
      stack: error.stack
    });
    throw error;
  }
};