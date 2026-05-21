import api from "@/lib/api";

export async function getReplies(postId: number) {
    const response = await api.get(`/posts/parent/${postId}`);

    return response.data.data;
}