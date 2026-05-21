import { useQuery } from "@tanstack/react-query";
import { getCategoryBySlug } from "../api/get-category-by-slug";

export function useCategoryBySlug(slug: string) {
    return useQuery({
        queryKey : ["/", slug],
        queryFn: () => getCategoryBySlug(slug!),
    });

}