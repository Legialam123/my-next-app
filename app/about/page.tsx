export const metadata = {
  title: "About - My Next App",
  description: "About page of my Next.js app",
};

export default function AboutPage() {
  return (
    <section>
      <h1 className ="text-3xl font-bold mb-4">About Us</h1>
      <p className ="text-slate-300">
        This page is render by the App Router. Tailwind is applied for styling.
      </p>
      <ul className="list-disc pl-6 space-y-1">
        <li>App router (layout, page, routing)</li>
        <li>Server vs Client Components</li>
        <li>Metadata API</li>
      </ul>
    </section>
  )
} 