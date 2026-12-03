// Placeholder: replace with the Lovable project's own src/routes/index.tsx.
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-8 text-center">
      <div>
        <h1 className="text-3xl font-semibold text-slate-900">Naït Emballage Avicole</h1>
        <p className="mt-3 text-slate-600">Site en cours de mise en ligne.</p>
      </div>
    </main>
  );
}
