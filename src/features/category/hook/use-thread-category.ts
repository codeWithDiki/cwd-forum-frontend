import { useInfiniteQuery } from "@tanstack/react-query";
import { getCategoryThreads } from "../api/get-category-threads";

export function useCategoryThreads(id: number) {
    return useInfiniteQuery({
        initialPageParam: 1,
        queryKey: ["/", "threads", id],
        queryFn: ({ pageParam = 1 }) => getCategoryThreads(id, pageParam, 10),
        getNextPageParam: (lastPage) => {
            if (
                !lastPage.pagination
                .has_next_page
            ) {
                return undefined;
            }

            return lastPage.pagination
                .next_page;
        },
        
    });

}