"use client";

import { forwardRef } from "react";
import type { GeneratedResults } from "@/lib/types";

interface ShareCardProps {
  results: GeneratedResults;
}

export const ShareCard = forwardRef<HTMLDivElement, ShareCardProps>(function ShareCard({ results }, ref) {
  const { mainName, stageName, stageNameHangul, dramaCharacter, themeColor } = results;

  return (
    <div
      ref={ref}
      className={`w-full max-w-sm mx-auto rounded-3xl overflow-hidden bg-gradient-to-br ${themeColor} p-6 shadow-xl border border-white/30`}
    >
      <div className="text-center text-gray-800">
        <p className="text-sm font-medium opacity-90 uppercase tracking-wider mb-1">Your Korean Name</p>
        <h2 className="text-3xl font-bold">{mainName.romanization}</h2>
        <p className="text-4xl mt-1 mb-2" lang="ko">{mainName.hangul}</p>
        <p className="text-sm italic opacity-90">Meaning: {mainName.meaning}</p>
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {mainName.personalityTags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-medium bg-white/60 backdrop-blur"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-white/40 text-left">
          <p className="text-xs font-medium opacity-80 mb-1">K‑Pop Stage Name</p>
          <p className="font-semibold">{stageName} ({stageNameHangul})</p>
          <p className="text-xs font-medium opacity-80 mt-2 mb-1">K‑Drama alter ego</p>
          <p className="font-semibold">{dramaCharacter.name} ({dramaCharacter.nameHangul})</p>
          <p className="text-xs mt-0.5 opacity-90">{dramaCharacter.roleLabel}</p>
        </div>
        <p className="text-xs mt-3 opacity-70">Seoul Persona · Discover Your Korean Name</p>
      </div>
    </div>
  );
});
