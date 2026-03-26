"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowUp } from "lucide-react";
import { type Comment } from "@/data/mock-data";
import { useState } from "react";

interface CommentSectionProps {
  comments: Comment[];
}

export function CommentSection({ comments }: CommentSectionProps) {
  const [newComment, setNewComment] = useState("");

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">
        Comments ({comments.length})
      </h2>

      {/* Add comment */}
      <div className="flex gap-3">
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="bg-blue-100 text-blue-700 text-sm">L</AvatarFallback>
        </Avatar>
        <div className="flex-1 flex gap-2">
          <Input
            placeholder="Write a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="flex-1"
          />
          <Button className="bg-blue-700 hover:bg-blue-800 shrink-0">Post</Button>
        </div>
      </div>

      {/* Comments list */}
      <div className="space-y-3">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-3 rounded-lg border border-gray-100 bg-gray-50/50 p-4">
            <Avatar className="h-8 w-8 shrink-0">
              <AvatarFallback className="bg-gray-200 text-gray-600 text-sm">
                {comment.author.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-900">{comment.author}</span>
                <span className="text-xs text-gray-400">{comment.createdAt}</span>
              </div>
              <p className="mt-1 text-sm text-gray-600">{comment.content}</p>
              <button className="mt-2 flex items-center gap-1 text-xs text-gray-400 hover:text-blue-600 transition-colors">
                <ArrowUp className="h-3 w-3" />
                {comment.upvotes}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
