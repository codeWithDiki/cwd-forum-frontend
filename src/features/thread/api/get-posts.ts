import api from "@/lib/api";


export async function getThreadPosts(threadId: number) {
    const response = await api.get(`/posts/thread/${threadId}`);

    return response.data.data;
}