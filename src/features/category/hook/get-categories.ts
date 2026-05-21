import { useQuery } from "@tanstack/react-query";
import { getAllCategories } from "../api/get-categories";

export function useCategories() {
    return useQuery({
        queryKey : ["/"],
        queryFn: getAllCategories,
    });

}