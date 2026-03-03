import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <article className="rounded-2xl border border-gray-200 dark:border-gray-800 p-5 hover:shadow-sm transition">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold leading-snug">
          <Link href={`/blog/${post.slug}/`} className="hover:underline underline-offset-4">
            {post.title}
          </Link>
        </h3>
        <time className="text-xs text-gray-500 font-mono shrink-0 pt-0.5">
          {post.date}
        </time>
      </div>

      {post.summary ? (
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-2">
          {post.summary}
        </p>
      ) : null}

      {post.tags && post.tags.length ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {post.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="text-xs rounded-full border border-gray-200 dark:border-gray-700 px-2 py-0.5 text-gray-500 dark:text-gray-400"
            >
              {t}
            </span>
          ))}
        </div>
      ) : null}

      <div className="mt-4">
        <Link
          href={`/blog/${post.slug}/`}
          className="text-sm font-medium hover:underline underline-offset-4"
        >
          Read →
        </Link>
      </div>
    </article>
  );
}
