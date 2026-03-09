"use client";

import { useCallback, useRef, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import html2canvas from "html2canvas";
import { ShareCard } from "@/components/ShareCard";
import type { GeneratedResults } from "@/lib/types";

function ResultsContent() {
  const searchParams = useSearchParams();
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  let results: GeneratedResults | null = null;
  try {
    const data = searchParams.get("data");
    if (data) {
      results = JSON.parse(decodeURIComponent(atob(data))) as GeneratedResults;
    }
  } catch {
    results = null;
  }

  const handleDownload = useCallback(async () => {
    if (!cardRef.current || !results) return;
    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: null,
      });
      const link = document.createElement("a");
      link.download = `seoul-persona-${results.mainName.romanization}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (e) {
      console.error(e);
    }
  }, [results]);

  const handleShare = useCallback(async () => {
    if (!results) return;
    const text = `My Korean name is ${results.mainName.romanization} (${results.mainName.hangul}) — ${results.mainName.meaning}. Stage name: ${results.stageName}. My K-Drama character: ${results.dramaCharacter.name} (${results.dramaCharacter.nameHangul}) — ${results.dramaCharacter.roleLabel}. ${results.dramaCharacter.rolePitch} Discover yours at Seoul Persona!`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Seoul Persona - My Korean Name",
          text,
        });
        return;
      } catch {
        // fallback to copy
      }
    }
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [results]);

  const copyResult = useCallback(async () => {
    if (!results) return;
    const text = `My Korean name is ${results.mainName.romanization} (${results.mainName.hangul}) — ${results.mainName.meaning}. Why it suits me: ${results.mainName.personalityMatch}. Stage name: ${results.stageName}. My K-Drama character: ${results.dramaCharacter.name} (${results.dramaCharacter.nameHangul}) — ${results.dramaCharacter.roleLabel}. ${results.dramaCharacter.rolePitch}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [results]);

  if (!results) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4">
        <p className="text-gray-600 mb-4">No results found. Take the quiz to get your Korean name!</p>
        <Link
          href="/quiz"
          className="px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-neon-pink to-neon-purple"
        >
          Start Quiz
        </Link>
      </main>
    );
  }

  const { mainName } = results;

  return (
    <main className="min-h-screen px-4 py-8 pb-24">
      <div className="max-w-lg mx-auto">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Your Seoul Persona</h1>

        <div className="mb-6">
          <div className="text-center mb-4">
            <p className="text-3xl font-bold text-gray-800">{mainName.romanization}</p>
            <p className="text-4xl mt-1" lang="ko">{mainName.hangul}</p>
            <p className="text-gray-600 mt-2">Meaning: {mainName.meaning}</p>
            <p className="text-gray-600 mt-2 text-sm italic">Why it suits you: {mainName.personalityMatch}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {mainName.personalityTags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-sm font-medium bg-pastel-lavender/80"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 mb-8">
          <div className="p-4 rounded-2xl bg-white/80 border border-gray-100">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">K‑Pop Stage Name</p>
            <p className="font-semibold text-lg">{results.stageName} ({results.stageNameHangul})</p>
          </div>
          <div className="p-4 rounded-2xl bg-gradient-to-br from-violet-50 to-fuchsia-50 border border-violet-100 overflow-hidden">
            <p className="text-xs font-medium text-violet-600 uppercase tracking-wider mb-1">Your K‑Drama alter ego</p>
            <p className="text-sm text-gray-600 mb-2">The character you&apos;d play in a K‑Drama — name + role</p>
            <p className="font-bold text-lg text-gray-800">{results.dramaCharacter.name} <span lang="ko" className="font-normal text-gray-600">({results.dramaCharacter.nameHangul})</span></p>
            <p className="mt-2 inline-block px-3 py-1 rounded-full text-sm font-medium bg-violet-200/80 text-violet-800">
              {results.dramaCharacter.roleLabel}
            </p>
            <p className="mt-2 text-sm text-gray-600 italic">&ldquo;{results.dramaCharacter.rolePitch}&rdquo;</p>
          </div>
        </div>

        <p className="text-center text-sm font-medium text-gray-600 mb-3">Share card</p>
        <div className="flex justify-center mb-6">
          <ShareCard ref={cardRef} results={results} />
        </div>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={handleDownload}
            className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-neon-pink to-neon-purple"
          >
            Download card
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="w-full py-3 rounded-xl font-semibold border-2 border-neon-purple text-neon-purple hover:bg-purple-50"
          >
            Share
          </button>
          <button
            type="button"
            onClick={copyResult}
            className="w-full py-3 rounded-xl font-semibold border-2 border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            {copied ? "Copied!" : "Copy result text"}
          </button>
          <Link
            href="/quiz"
            className="block w-full py-3 rounded-xl font-semibold text-center border-2 border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            Generate again
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center">
          <p className="text-gray-600">Loading your results...</p>
        </main>
      }
    >
      <ResultsContent />
    </Suspense>
  );
}
