import { useParams } from "react-router"
import { useCategoryBySlug } from "../hook/use-category-by-slug";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getCategoryThreads } from "../api/get-category-threads";
import { ThreadCard } from "@/features/thread/components/thread-card";
import { CreateThread } from "@/features/thread/components/create-thread";
import { Button } from "@/components/ui/button";

interface ThreadData {
    id: number;
    title: string;
    author_id: number;
    pinned_by: number | null;
    category_id: number;
    is_pinned: boolean;
    is_locked: boolean;
    is_solved: boolean;
    last_post_at: string;
    created_at: string;
}

export function CategoryIndex() {
    const { slug } = useParams();

    const categoryQuery = useCategoryBySlug(slug!);

    const threadsQuery = useInfiniteQuery({
        initialPageParam: 1,
        queryKey: ["/", "threads", slug],
        queryFn: ({ pageParam = 1 }) => getCategoryThreads(categoryQuery.data?.id!, pageParam, 10),
        enabled: !!categoryQuery.data?.id,
        getNextPageParam: (lastPage) => {
            console.log(lastPage.pagination);
            if (
                !lastPage.pagination
                    .has_next_page
            ) {
                return undefined;
            }
            
            return lastPage.pagination
                .next_page;
        },
    })

    const category = categoryQuery.data;

    const threads = threadsQuery.data?.pages.flatMap(
        (page: {
            data: ThreadData[];
        }) => page.data
    ) || [];

    return (
        <div>
            <CreateThread categoryId={category?.id} />
            <div className="space-y-3">
                {threadsQuery
                .isFetchingNextPage &&
                "Loading..."}

                {threads?.map((thread: any) => (
                    <ThreadCard
                        key={thread.id}
                        title={thread.title}
                        thread_id={thread.id}
                        author_id={thread.author_id}
                        pinned_by={thread.pinned_by}
                        category_id={thread.category_id}
                        is_pinned={thread.is_pinned}
                        is_locked={thread.is_locked}
                        is_solved={thread.is_solved}
                        last_post_at={thread.last_post_at}
                        created_at={thread.created_at}
                    />
                ))}

                <div className="flex items-center justify-center">
                    <Button
                    onClick={() =>
                        threadsQuery.fetchNextPage()
                    }

                    disabled={
                        !threadsQuery.hasNextPage ||
                        threadsQuery.isFetchingNextPage
                    }
                    >
                    Load More
                    </Button>
                </div>

            </div>

        </div>
    )
}