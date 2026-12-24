// One helper for every API call. The cookie is sent automatically (same origin).
export async function api(path, { method = "GET", body } = {}) {
  const response = await fetch(`/api${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || "Server is not responding, try again");
    error.status = response.status;
    throw error;
  }
  return data;
}
