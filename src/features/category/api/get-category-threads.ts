import api  from "@/lib/api";

type Param = {
    page?: number;
    per_page?: number;
}

export async function getCategoryThreads(id: number, page: number = 1, per_page: number = 10) {
    const response = await api.get(`/threads/category/${id}`, {
        params: {
            page: page,
            per_page: per_page,
            order:"desc",
        } as Param
    });


    return response.data;
}