export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-orange-500 via-red-500 to-purple-600 p-8 text-white">
      <div className="max-w-2xl text-center">
        <h1 className="mb-6 text-6xl font-black tracking-tight drop-shadow-lg">
          Hallo Jordy — LFG! 🚀🔥
        </h1>
        <p className="mb-8 text-2xl font-medium opacity-95">
          Je draait nu een echte Next.js-app op je eigen pc.
        </p>
        <div className="grid gap-4 rounded-2xl bg-white/10 p-8 text-left backdrop-blur-sm">
          <div className="flex items-center gap-3 text-lg">
            <span className="text-2xl">✅</span>
            <span>Lokale dev-server: <code className="rounded bg-black/30 px-2 py-1 font-mono text-sm">localhost:3000</code></span>
          </div>
          <div className="flex items-center gap-3 text-lg">
            <span className="text-2xl">✅</span>
            <span>TypeScript + Tailwind CSS</span>
          </div>
          <div className="flex items-center gap-3 text-lg">
            <span className="text-2xl">✅</span>
            <span>Hot-reload werkt — je leest dit live</span>
          </div>
          <div className="flex items-center gap-3 text-lg">
            <span className="text-2xl">⚡</span>
            <span>Volgende stap: GitHub-push + Vercel-deploy</span>
          </div>
        </div>
        <p className="mt-8 text-sm opacity-75">
          Bolt heb je hier niet meer voor nodig.
        </p>
      </div>
    </main>
  );
}
