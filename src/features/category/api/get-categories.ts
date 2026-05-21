import api from "@/lib/api";

export async function getAllCategories() {
    const response = await api.get("/categories");

    return response.data.data;
}