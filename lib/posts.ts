export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string; // ISO
};

export const posts: Post[] = [
  {
    slug: "nextjs-app-router",
    title: "Hiểu App Router trong Next.js",
    excerpt: "Tổng quan về layout, page, server/client components.",
    content: "Nội dung bài viết... (demo)",
    date: "2025-11-01",
  },
  {
    slug: "tailwind-quickstart",
    title: "Tailwind CSS nhanh gọn",
    excerpt: "Cấu hình và cách dùng utility-first.",
    content: "Nội dung bài viết... (demo)",
    date: "2025-11-02",
  },
];
