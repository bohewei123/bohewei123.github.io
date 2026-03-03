---
title: "Next.js 静态导出踩坑记录"
date: "2026-03-02"
tags: ["Next.js", "GitHub Pages", "踩坑"]
summary: "output: export 模式下的常见问题：图片不显示、路径 404、动态路由报错，一文全收录。"
---

# Next.js 静态导出踩坑记录

静态导出（`output: 'export'`）是 Next.js 提供的"零运行时"部署模式，但它和标准的 Node.js 服务器模式有一些关键差异，新手很容易踩坑。

## 坑 1：`next/image` 图片不显示

**现象**：本地开发正常，部署后图片 404 或报错。

**原因**：静态导出没有 Image Optimization 服务（需要运行时）。

**修复**：

```js
// next.config.ts
images: {
  unoptimized: true,
}
```

## 坑 2：多级路由 404

**现象**：`/blog/my-post` 直接访问返回 404，但从首页点击链接正常。

**原因**：静态托管服务器不知道如何处理没有对应文件的 URL。

**修复**：

```js
trailingSlash: true,  // /blog/my-post -> /blog/my-post/index.html
```

这样每个路由都会生成一个 `index.html`，静态服务器能正确匹配。

## 坑 3：动态路由需要 `generateStaticParams`

**现象**：`/blog/[slug]` 构建时报错 `Page "/blog/[slug]/page" is missing "generateStaticParams()"`。

**修复**：在动态路由页面导出 `generateStaticParams`：

```ts
export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}
```

## 小结

三个配置记牢了，静态导出就基本无坑：

| 配置 | 作用 |
|------|------|
| `output: 'export'` | 开启静态导出 |
| `trailingSlash: true` | 避免路由 404 |
| `images.unoptimized: true` | 兼容无运行时环境 |
