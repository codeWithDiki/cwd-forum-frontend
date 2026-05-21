import { useQuery } from "@tanstack/react-query";

import { getTags } from "../api/get-tags";

export function useTags() {
    return useQuery({
        queryKey: ["tags"],
        queryFn: getTags,
    });
}