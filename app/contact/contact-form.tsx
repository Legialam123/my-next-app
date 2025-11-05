"use client";

export default function ContactForm() {
  return (
    <form
      className="space-y-3 max-w-md"
      onSubmit={(e) => { e.preventDefault(); alert("Submitted (demo)"); }}
    >
      <div>
        <label className="block text-sm mb-1">Name</label>
        <input className="w-full rounded-md border p-2 text-white" required />
      </div>
      <div>
        <label className="block text-sm mb-1">Email</label>
        <input type="email" className="w-full rounded-md border p-2 text-white" required />
      </div>
      <div>
        <label className="block text-sm mb-1">Message</label>
        <textarea className="w-full rounded-md border p-2 text-white" rows={4} required />
      </div>
      <button className="rounded-md px-4 py-2 bg-sky-500 hover:bg-sky-700">
        Send
      </button>
    </form>
  );
}
