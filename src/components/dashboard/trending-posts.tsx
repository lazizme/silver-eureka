import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUp, MessageSquare } from "lucide-react";
import { communityPosts } from "@/data/mock-data";
import Link from "next/link";

const categoryColors: Record<string, string> = {
  General: "bg-gray-100 text-gray-700",
  Academic: "bg-blue-50 text-blue-700",
  Housing: "bg-purple-50 text-purple-700",
  Events: "bg-amber-50 text-amber-700",
  Memes: "bg-pink-50 text-pink-700",
};

export function TrendingPosts() {
  const trending = [...communityPosts].sort((a, b) => b.upvotes - a.upvotes).slice(0, 3);

  return (
    <Card className="border-gray-200 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base font-semibold">Trending Posts</CardTitle>
        <Link href="/community" className="text-sm text-blue-600 hover:underline">
          View all
        </Link>
      </CardHeader>
      <CardContent className="space-y-3">
        {trending.map((post) => (
          <Link
            key={post.id}
            href={`/community/${post.id}`}
            className="block rounded-lg border border-gray-100 bg-gray-50/50 p-3 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-medium text-gray-900 line-clamp-1">{post.title}</p>
              <Badge className={`shrink-0 text-[10px] ${categoryColors[post.category] || ""}`}>
                {post.category}
              </Badge>
            </div>
            <div className="mt-2 flex items-center gap-3 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <ArrowUp className="h-3 w-3" />
                {post.upvotes}
              </span>
              <span className="flex items-center gap-1">
                <MessageSquare className="h-3 w-3" />
                {post.comments.length}
              </span>
              <span>{post.createdAt}</span>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
