export default function LoadingBlog() {
  return (
    <div className="space-y-3 animate-pulse">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="h-16 bg-slate-800 rounded" />
      ))}
    </div>
  );
}
