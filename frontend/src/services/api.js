const API_URL = "http://localhost:5000/api";

export const getEvents = async () => {
  const res = await fetch(`${API_URL}/events`);
  return res.json();
};

export const subscribe = async (email, link) => {
  await fetch(`${API_URL}/subscribe`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, link })
  });
};
