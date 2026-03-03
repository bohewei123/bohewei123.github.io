import { getAllPosts, getPostBySlug } from "@/lib/posts";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await getPostBySlug(slug);
    return {
      title: `${post.title} · bohewei123`,
      description: post.summary,
    };
  } catch {
    return { title: "Post not found" };
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;

  let post;
  try {
    post = await getPostBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-12 space-y-8">
      {/* Header */}
      <header className="space-y-3">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Link href="/blog/" className="hover:underline underline-offset-4">
            Blog
          </Link>
          <span>/</span>
          <time className="font-mono">{post.date}</time>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight leading-snug">
          {post.title}
        </h1>
        {post.summary && (
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            {post.summary}
          </p>
        )}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs rounded-full border border-gray-200 dark:border-gray-700 px-2 py-0.5 text-gray-500 dark:text-gray-400"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Content */}
      <div
        className="prose prose-gray dark:prose-invert max-w-none
          prose-headings:font-semibold prose-headings:tracking-tight
          prose-a:text-blue-600 dark:prose-a:text-blue-400
          prose-code:before:content-none prose-code:after:content-none
          prose-pre:bg-gray-900 prose-pre:text-gray-100"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />

      {/* Back link */}
      <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
        <Link href="/blog/" className="text-sm font-medium hover:underline underline-offset-4">
          ← Back to Blog
        </Link>
      </div>
    </article>
  );
}
