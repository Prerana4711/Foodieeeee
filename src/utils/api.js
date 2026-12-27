// Calls to our own /api routes. Each result is shared between pages, so moving
// back and forth doesn't load it again. A failed request is forgotten, so
// "Try again" really tries again.
const requests = new Map();

const getJson = async (url) => {
  const res = await fetch(url);
  const body = await res.json().catch(() => null);
  if (!res.ok || !body) {
    const error = new Error(body?.error || "Something went wrong. Please try again.");
    error.status = res.status;
    throw error;
  }
  return body;
};

const once = (url) => {
  if (!requests.has(url)) {
    requests.set(url, getJson(url).catch((err) => {
      requests.delete(url);
      throw err;
    }));
  }
  return requests.get(url);
};

export const fetchRestaurants = () => once("/api/restaurants");
export const fetchMenu = (id) => once(`/api/menu?id=${encodeURIComponent(id)}`);
