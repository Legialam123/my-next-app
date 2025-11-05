"use client";

export default function BlogError({error, reset}: {error: Error; reset: () => void}) {
    return (
        <div className="space-y-2">
            <h1 className="text-4xl font-bold mb-4">Error Loading Blog Posts</h1>
            <pre className="whitespace-pre-wrap text-sm optical-80">{error.message}</pre>
            <button onClick={reset} className="text-blue-500 hover:underline">Try Again</button>
        </div>
    );
}