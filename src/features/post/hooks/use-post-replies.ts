import { useQuery } from "@tanstack/react-query";

import { getReplies } from "../api/get-post-replies";

export function usePostReplies(postId: number) {
    return useQuery({
        queryKey : ["/posts/replies", postId],
        queryFn: () => getReplies(postId!),
    });

}