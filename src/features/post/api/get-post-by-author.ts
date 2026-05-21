import api from "@/lib/api";

export async function getPostByAuthorId(postId: number) {
    const response = await api.get(`/posts/${postId}`);

    return response.data.data;
}