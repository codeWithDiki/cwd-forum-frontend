import api from "@/lib/api";

type Param = {
    page?: number;
    per_page?: number;
}

export async function getAllCategories(page: number = 1, per_page: number = 10) {
    const response = await api.get("/categories", {
        params: {
            page: page,
            per_page: per_page,
        } as Param
    });

    return response.data;
}