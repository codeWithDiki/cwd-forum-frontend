import { useParams } from "react-router"
import { useCategoryBySlug } from "../hook/get-category-by-slug";
import { useQuery } from "@tanstack/react-query";
import { getCategoryThreads } from "../api/get-category-threads";
import { ThreadCard } from "@/features/thread/components/thread-card";
import { CreateThread } from "@/features/thread/components/create-thread";

export function CategoryIndex() {
    const { slug } = useParams();

    const categoryQuery = useCategoryBySlug(slug!);

    const threadsQuery = useQuery({
        queryKey: ["/", "threads", slug],
        queryFn: () => getCategoryThreads(categoryQuery.data?.id!),
        enabled: !!categoryQuery.data?.id,
    })

    const category = categoryQuery.data;

    const threads = threadsQuery.data;

    return (
        <div>
            <CreateThread categoryId={category?.id}/>
            <div className="space-y-3">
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
            </div>

        </div>
    )
}