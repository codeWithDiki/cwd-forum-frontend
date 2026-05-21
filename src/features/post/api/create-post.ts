import api from "@/lib/api";

export async function createPost(data: {
    threadId: number;
    parentId?: number;
    content: string;
    attachments?: string[];
}) {
  const response = await api.post(
    "/posts",
    data
  );

  return response.data;
}