import { useQuery } from "@tanstack/react-query";
import { getThreadPosts } from "../api/get-posts";

export function useThreadPosts(threadId : number)
{
    return useQuery({
        queryKey: ["/posts/thread", threadId],
        queryFn : () => getThreadPosts(threadId!)
    })
}