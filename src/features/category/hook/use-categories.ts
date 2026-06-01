import { useInfiniteQuery } from "@tanstack/react-query";
import { getAllCategories } from "../api/get-categories";

export function useCategories() {
    return useInfiniteQuery({
        initialPageParam: 1,
        queryKey: ["/categories"],
        queryFn: ({ pageParam = 1 }) => getAllCategories(pageParam, 10),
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