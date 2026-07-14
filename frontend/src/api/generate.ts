import api from "./client";

export async function uploadImage(file: File): Promise<string> {
  const form = new FormData();
  form.append("file", file);
  const { data } = await api.post("/upload", form);
  return data.image_url;
}

export async function generateReading(params: {
  image_url: string;
  art_style: string;
  deck_type: string;
  spread_type?: string;
}) {
  const { data } = await api.post("/generate", params);
  return data;
}

export async function getReading(id: string) {
  const { data } = await api.get(`/generate/${id}`);
  return data;
}

export async function listReadings(page = 1, limit = 20) {
  const { data } = await api.get("/readings", { params: { page, limit } });
  return data;
}

export async function deleteReading(id: string) {
  await api.delete(`/readings/${id}`);
}
