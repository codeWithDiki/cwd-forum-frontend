import { useQuery } from "@tanstack/react-query";

import { getPostById } from "../api/get-post-by-id";

export function usePostById(postId: number) {
    return useQuery({
        queryKey : ["/posts", postId],
        queryFn: () => getPostById(postId!),
    });

}