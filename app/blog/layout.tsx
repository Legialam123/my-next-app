export const metadata = {
  title: { default: "Blog", template: "%s | Blog | My App" },
  openGraph: { type: "article" },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <header className="border-b border-slate-700 pb-2">
        <h1 className="text-2xl font-semibold">Blog</h1>
        <p className="text-slate-400">Bài viết & ghi chú học tập</p>
      </header>
      {children}
    </section>
  );
}
