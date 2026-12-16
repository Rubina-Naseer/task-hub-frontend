const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("VITE_API_BASE_URL is not configured");
}

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

export const taskAPI = {
  getAll: () => request("/api/tasks"),

  create: (title) =>
    request("/api/tasks", {
      method: "POST",
      body: JSON.stringify({ title }),
    }),

  update: (id, updates) =>
    request(`/api/tasks/${id}`, {
      method: "PUT",
      body: JSON.stringify(updates),
    }),

  delete: (id) =>
    request(`/api/tasks/${id}`, {
      method: "DELETE",
    }),
};
