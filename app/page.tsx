import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export default function HomePage() {
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 space-y-20">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="space-y-6">
        <p className="text-xs font-mono tracking-widest text-gray-500 uppercase">
          AI Testing Platform · SDET · LLM Evaluation · Quality Engineering
        </p>

        <h1 className="text-4xl font-semibold tracking-tight leading-tight max-w-2xl">
          AI-Native Quality Engineering for Modern Software
        </h1>

        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl leading-relaxed">
          I build AI-powered testing platforms and reliability tooling—focused on
          scalable automation, LLM evaluation, flaky test governance, and
          production-grade quality signals.
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/blog/"
            className="rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2 text-sm font-medium hover:opacity-80 transition-opacity"
          >
            Read the Blog
          </Link>
          <Link
            href="#projects"
            className="rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-2 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            Featured Projects
          </Link>
          <a
            href="https://github.com/bohewei123"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-2 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            GitHub
          </a>
        </div>

        {/* Hero highlights */}
        <div className="grid gap-3 sm:grid-cols-3 pt-2">
          {[
            {
              title: "AI Testing Platform",
              desc: "Test assets, orchestration, reporting & observability.",
            },
            {
              title: "LLM Evaluation & Guardrails",
              desc: "Deterministic harness, regression, cost/latency metrics.",
            },
            {
              title: "Quality Signals at Scale",
              desc: "Flaky triage, failure clustering, CI quality gates.",
            },
          ].map((x) => (
            <div
              key={x.title}
              className="rounded-2xl border border-gray-200 dark:border-gray-800 p-4"
            >
              <div className="text-sm font-semibold">{x.title}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {x.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── What I Do ────────────────────────────────────────── */}
      <section>
        <h2 className="text-2xl font-semibold">What I Do</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <SkillCard
            title="Quality Engineering (SDET)"
            items={[
              "Design automation strategy (API / UI / contract)",
              "Build stable assertions and test oracles",
              "Reduce flakiness with triage + quarantine + fixes",
              "CI quality gates based on actionable signals",
            ]}
            tech="Playwright · Selenium · pytest · JUnit · GitHub Actions"
          />
          <SkillCard
            title="AI Engineering (LLM + Evaluation)"
            items={[
              "Evaluation harnesses for LLM-driven testing",
              "Prompt/version management + regression prevention",
              "Guardrails: schema constraints, fallback, cost control",
              "Metrics: false-positive rate, latency, token cost",
            ]}
            tech="OpenAI API · LangChain · structured output · evals"
          />
          <SkillCard
            title="Platform Engineering"
            items={[
              "Test asset management (test-as-code), orchestration",
              "Observability-first failures (logs / metrics / traces)",
              "Parallel execution, isolation, env health checks",
              "Developer experience: CLI, templates, fast feedback",
            ]}
            tech="OTel-style instrumentation · Docker · CI pipelines"
          />
          <SkillCard
            title="Tooling & Ecosystem"
            items={[
              "Result pipelines + failure analytics dashboards",
              "Flaky detection, clustering, trend reporting",
              "Pragmatic reliability engineering practices",
              "Inner-loop tooling that ships and gets adopted",
            ]}
            tech="Python · TypeScript · SQL · data pipelines"
          />
        </div>
      </section>

      {/* ── Featured Projects ─────────────────────────────────── */}
      <section id="projects">
        <h2 className="text-2xl font-semibold">Featured Projects</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <ProjectCard
            title="Flaky Analyzer"
            tagline="Turn reruns into actionable signals."
            bullets={[
              "Parse JUnit XML + logs → flaky likelihood score",
              "Failure bucket classification + quarantine suggestions",
              "CI-friendly: outputs Markdown/HTML summary artifact",
            ]}
          />
          <ProjectCard
            title="Failure Clustering Toolkit"
            tagline="Group failures by root-cause pattern."
            bullets={[
              "Stacktrace/log heuristics + embedding clustering",
              "Top regression buckets per PR / build",
              "Designed for scale: works on 10k+ test results",
            ]}
          />
          <ProjectCard
            title="LLM Test Harness"
            tagline="Deterministic eval for LLM-generated tests."
            bullets={[
              "Prompt versioning + regression suite",
              "Metrics: FP rate, cost per run, latency, stability",
              "Guardrails: schema, temperature, fallback chain",
            ]}
          />
        </div>
      </section>

      {/* ── Latest Writing ────────────────────────────────────── */}
      <section>
        <div className="flex items-end justify-between gap-3">
          <h2 className="text-2xl font-semibold">Latest Writing</h2>
          <Link href="/blog/" className="text-sm font-medium hover:underline underline-offset-4">
            View all →
          </Link>
        </div>

        {recentPosts.length > 0 ? (
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {recentPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <p className="mt-5 text-sm text-gray-500">
            First post coming soon.{" "}
            <Link href="/blog/" className="hover:underline underline-offset-4">
              Check the blog →
            </Link>
          </p>
        )}
      </section>
    </div>
  );
}

/* ── Sub-components ──────────────────────────────────────────── */

function SkillCard({
  title,
  items,
  tech,
}: {
  title: string;
  items: string[];
  tech: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-5">
      <div className="font-semibold">{title}</div>
      <ul className="mt-3 space-y-1.5 text-sm text-gray-600 dark:text-gray-400 list-disc pl-5">
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-gray-400 dark:text-gray-500">{tech}</p>
    </div>
  );
}

function ProjectCard({
  title,
  tagline,
  bullets,
}: {
  title: string;
  tagline: string;
  bullets: string[];
}) {
  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-5 flex flex-col">
      <div className="font-semibold">{title}</div>
      <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">{tagline}</div>
      <ul className="mt-3 space-y-1.5 text-sm text-gray-600 dark:text-gray-400 list-disc pl-5 flex-1">
        {bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <div className="mt-5 flex gap-3 text-sm text-gray-400">
        <span className="cursor-default">Repo (coming soon)</span>
      </div>
    </div>
  );
}
