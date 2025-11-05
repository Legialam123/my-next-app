import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-bold">404 — Not Found</h1>
      <p>Trang bạn tìm không tồn tại.</p>
      <Link href="/" className="text-blue-600 hover:underline">Về trang chủ</Link>
    </div>
  );
}
