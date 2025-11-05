export default function Page() {
  return (
    <div className="p-6 rounded-xl bg-background text-foreground">
      <h1 className="text-2xl font-bold">Tailwind v4 OK 🎉</h1>
      <p className="mt-2 text-sm">Màu lấy từ @theme inline trong globals.css</p>
      <button className="mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white hover:opacity-90">
        Button
      </button>
    </div>
  );
}