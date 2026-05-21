import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../api/get-posts";


export function usePosts() {
    return useQuery({
        queryKey : ["/posts"],
        queryFn: () => getPosts(),
    });

}