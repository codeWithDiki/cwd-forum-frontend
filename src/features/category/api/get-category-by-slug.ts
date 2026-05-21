import api from "@/lib/api";

export async function getCategoryBySlug(categorySlug: string) {
    const response = await api.get(`/categories/slug/${categorySlug}`);

    return response.data.data;
}