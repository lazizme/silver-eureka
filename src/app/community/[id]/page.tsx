import { communityPosts } from "@/data/mock-data";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ArrowUp, ArrowLeft } from "lucide-react";
import { CommentSection } from "@/components/community/comment-section";
import Link from "next/link";
import { notFound } from "next/navigation";

const categoryColors: Record<string, string> = {
  General: "bg-gray-100 text-gray-700",
  Academic: "bg-blue-50 text-blue-700",
  Housing: "bg-purple-50 text-purple-700",
  Events: "bg-amber-50 text-amber-700",
  Memes: "bg-pink-50 text-pink-700",
};

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = communityPosts.find((p) => p.id === id);

  if (!post) return notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href="/community"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to community
      </Link>

      {/* Post */}
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-blue-100 text-blue-700">
              {post.author.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium text-gray-900">{post.author}</p>
            <p className="text-xs text-gray-400">{post.createdAt}</p>
          </div>
          <Badge className={`ml-auto ${categoryColors[post.category] || ""}`}>
            {post.category}
          </Badge>
        </div>

        <h1 className="mt-4 text-xl font-bold text-gray-900">{post.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-gray-600">{post.content}</p>

        <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-4">
          <button className="flex items-center gap-1 rounded-full bg-gray-50 px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
            <ArrowUp className="h-4 w-4" />
            {post.upvotes}
          </button>
        </div>
      </div>

      {/* Comments */}
      <CommentSection comments={post.comments} />
    </div>
  );
}
