import { useQuery } from "@tanstack/react-query";
import { getCategoryThreads } from "../api/get-category-threads";

export function useCategoryThreads(id: number) {
    console.log("Masuk Juga");
    return useQuery({
        queryKey : [id],
        queryFn: () => getCategoryThreads(id!),
    });

}