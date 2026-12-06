import Helmet from "@/components/Helmet";

export default function VerifyToken() {
  return (
    <main className="grid min-h-screen place-items-center bg-gray-900">
      <Helmet title="Verifying Session | Auto API" />
      <div className="flex flex-col items-center gap-4">
        <img src="/logo.svg" alt="AutoAPI" className="h-10 w-10 animate-pulse" />
        <p className="text-sm text-gray-400">Loading your workspace…</p>
      </div>
    </main>
  );
}