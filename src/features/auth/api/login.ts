import api from "@/lib/api";

export async function login(data: {
  username: string;
  password: string;
}) {
  const response = await api.post(
    "/auth/login",
    data
  );

  return response.data;
}