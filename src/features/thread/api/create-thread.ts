import api from "@/lib/api";
import type { File } from "zod/v4/core";

export async function createThread(data: {
  title: string;
  slug: string;
  content : string;
  category_id?: number|null;
  attachments?: File[];
  tag_ids ?: number[];
}) {
  const response = await api.post(
    "/threads",
    data
  );

  console.log("createThread response:", response.data); // Log the response data for debugging

  return response.data.data;
}