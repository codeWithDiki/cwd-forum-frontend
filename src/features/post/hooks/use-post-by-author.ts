import { useQuery } from "@tanstack/react-query";

import { getPostByAuthorId } from "../api/get-post-by-author";

export function usePostByAuthorId(postId: number) {
    return useQuery({
        queryKey : ["/posts/author", postId],
        queryFn: () => getPostByAuthorId(postId!),
    });

}