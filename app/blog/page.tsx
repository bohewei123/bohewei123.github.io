import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog · bohewei123",
  description:
    "Notes on AI-native testing platforms, SDET practices, LLM evaluation, and quality signals at scale.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-2xl">
          Notes on AI-native testing platforms, SDET practices, LLM evaluation,
          and quality signals at scale.
        </p>
        <p className="mt-1 text-sm text-gray-400">
          {posts.length} {posts.length === 1 ? "post" : "posts"}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

      {posts.length === 0 && (
        <p className="text-sm text-gray-500">No posts yet—first one coming soon.</p>
      )}
    </div>
  );
}
