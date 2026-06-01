import { Card } from "@/components/ui/card";
import { ArrowDown, ArrowUp, MessageSquareMore } from "lucide-react";
import { useThreadPosts } from "../hook/use-thread-posts";
import { cn } from "@/lib/utils";

interface ThreadCardProps extends React.ComponentProps<typeof Card> {
    thread_id: number;
    author_id: number;
    category_id: number;
    pinned_by: number | null;
    is_pinned: boolean;
    is_locked: boolean;
    is_solved: boolean;
    last_post_at: string;
    title: string;
    created_at: string;
}


export function ThreadCard({
    thread_id,
    author_id,
    category_id,
    pinned_by,
    is_pinned,
    is_locked,
    is_solved,
    last_post_at,
    title,
    created_at,
    ...props
}: ThreadCardProps) {

    const postQuery = useThreadPosts(thread_id);

    if (postQuery.isLoading) {
        return <div>Loading...</div>;
    }

    if (postQuery.isError) {
        return <div>Error loading posts</div>;
    }

    const post = postQuery.data[0];
    const post_counts = postQuery.data.length;

    return (
        <div>
            <Card className={cn("rounded-none py-0 border border-primary-200")}>
                <div className="flex gap-3 items-stretch">
                    <div className="bg-gray-100/30 shrink-0 w-12 border-r border-primary-200 py-2">
                        <div className="col-span-1 shrink-0 flex flex-col items-center justify-center">
                            <div>
                                <ArrowUp className="size-5" />
                            </div>
                            <div>
                                {post.vote_score}
                            </div>
                            <div>
                                <ArrowDown className="size-5" />
                            </div>
                        </div>
                    </div>
                    <div className="space-y-3 col-span-11 py-3">
                        <div className="flex gap-1 items-center">
                            <div className="text-sm pr-1 border-r">
                                category
                            </div>
                            <h3 className="text-xl font-bold">
                                {title}
                            </h3>
                        </div>
                        <div className="prose prose-sm" dangerouslySetInnerHTML={{ __html: post.content }}>
                            
                        </div>
                        <div className="flex py-3 gap-2 items-center">
                            <div className="flex items-center gap-1">
                                <MessageSquareMore className="size-4" />
                                {post_counts}
                            </div>
                            <div className="text-xs text-muted-foreground">
                                Last post : {new Date(last_post_at).toLocaleString()}
                            </div>
                            <div className="text-xs text-muted-foreground">
                                Created : {new Date(created_at).toLocaleString()}
                            </div>
                        </div>
                    </div>
                </div>

            </Card>
        </div>
    );
}