import { useMutation } from "@tanstack/react-query";
import { createThread } from "../api/create-thread";


export function useCreateThread() {
    return useMutation({
        mutationFn: createThread
    });
}