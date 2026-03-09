import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-gradient-to-br from-pastel-lavender/50 via-white to-pastel-pink/40">
      <div className="max-w-xl w-full text-center animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-neon-purple via-neon-pink to-pastel-pink bg-clip-text text-transparent mb-4">
          Discover Your Korean Name & K‑Pop Persona
        </h1>
        <p className="text-gray-600 text-lg mb-8">
          Answer a quick personality quiz and get your personalized Korean name,
          K‑Pop stage name, and K‑Drama character name. Share your aesthetic
          identity card!
        </p>
        <Link
          href="/quiz"
          className="inline-block px-8 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-neon-pink to-neon-purple shadow-lg shadow-pink-200 hover:shadow-xl hover:shadow-pink-300 transition-all hover:scale-105 active:scale-100"
        >
          Start Quiz
        </Link>
        <p className="text-sm text-gray-500 mt-6">Takes under 1 minute · Mobile friendly</p>
      </div>
    </main>
  );
}
