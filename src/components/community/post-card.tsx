import { Badge } from "@/components/ui/badge";
import { ArrowUp, MessageSquare } from "lucide-react";
import { type CommunityPost } from "@/data/mock-data";
import Link from "next/link";

const categoryColors: Record<string, string> = {
  General: "bg-gray-100 text-gray-700",
  Academic: "bg-blue-50 text-blue-700",
  Housing: "bg-purple-50 text-purple-700",
  Events: "bg-amber-50 text-amber-700",
  Memes: "bg-pink-50 text-pink-700",
};

interface PostCardProps {
  post: CommunityPost;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/community/${post.id}`}>
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-gray-900">{post.title}</h3>
              <Badge className={`shrink-0 text-[11px] ${categoryColors[post.category] || ""}`}>
                {post.category}
              </Badge>
            </div>
            <p className="mt-1.5 text-sm text-gray-500 line-clamp-2">{post.content}</p>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-4 text-sm text-gray-400">
          <span className="flex items-center gap-1 font-medium text-gray-600">
            <ArrowUp className="h-4 w-4" />
            {post.upvotes}
          </span>
          <span className="flex items-center gap-1">
            <MessageSquare className="h-4 w-4" />
            {post.comments.length}
          </span>
          <span>by {post.author}</span>
          <span className="ml-auto">{post.createdAt}</span>
        </div>
      </div>
    </Link>
  );
}
