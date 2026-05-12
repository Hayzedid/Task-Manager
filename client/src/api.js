const isLocalOrigin =
  typeof window !== "undefined" &&
  /^https?:\/\/localhost(:\d+)?$/.test(window.location.origin);

const API_BASE_URL = isLocalOrigin
  ? "http://localhost:5000/api"
  : import.meta.env.VITE_API_URL ||
    "https://task-manager-f5hh.onrender.com/api";

export const apiRequest = async (path, options = {}) => {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const fullUrl = `${API_BASE_URL}${path}`;

  try {
    const response = await fetch(fullUrl, {
      ...options,
      headers,
    });

    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errorMsg = payload.message || "Request failed";
      throw new Error(errorMsg);
    }

    return payload;
  } catch (error) {
    throw error;
  }
};
