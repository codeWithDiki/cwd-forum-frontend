import api from "@/lib/api";

export async function getPostById(postId: number) {
    const response = await api.get(`/posts/${postId}`);

    return response.data.data;
}