import api from "./client";

export async function getMe() {
  const { data } = await api.get("/auth/me");
  return data;
}

export async function updateMe(displayName: string) {
  const { data } = await api.patch("/auth/me", { display_name: displayName });
  return data;
}
