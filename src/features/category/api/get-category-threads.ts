import api  from "@/lib/api";

export async function getCategoryThreads(id: number) {
    const response = await api.get(`/threads/category/${id}`);


    return response.data.data;
}