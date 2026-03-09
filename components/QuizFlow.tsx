"use client";

import { useState } from "react";
import type { QuizAnswers } from "@/lib/types";
import {
  favoriteColors,
  seasons,
  personalityTraits,
  vibeOptions,
  kpopConcepts,
  genderOptions,
  nameStyleOptions,
  countryRegions,
} from "@/lib/quizOptions";
import { differenceInYears, parseISO } from "date-fns";

const TOTAL_STEPS = 6;

export function QuizFlow({
  currentStep,
  onStepChange,
  onComplete,
}: {
  currentStep: number;
  onStepChange: (s: number) => void;
  onComplete: (a: QuizAnswers) => void;
}) {
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({
    birthdate: "",
    favoriteColor: "",
    favoriteSeason: "",
    personalityTraits: [],
    favoriteVibe: "",
    kpopConcept: "",
    genderPreference: "any",
    countryRegion: "us",
    nameStylePreference: "modern",
    nickname: "",
    optionalNote: "",
  });

  const update = (key: keyof QuizAnswers, value: unknown) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return !!answers.birthdate;
      case 1:
        return !!answers.favoriteColor;
      case 2:
        return !!answers.favoriteSeason;
      case 3:
        return (answers.personalityTraits?.length ?? 0) >= 1;
      case 4:
        return !!answers.favoriteVibe && !!answers.kpopConcept;
      case 5:
        return true;
      default:
        return true;
    }
  };

  const next = () => {
    if (currentStep < TOTAL_STEPS - 1) {
      onStepChange(currentStep + 1);
    } else {
      onComplete(answers as QuizAnswers);
    }
  };

  const back = () => {
    if (currentStep > 0) onStepChange(currentStep - 1);
  };

  const toggleTrait = (trait: string) => {
    const current = answers.personalityTraits ?? [];
    const nextTraits = current.includes(trait)
      ? current.filter((t) => t !== trait)
      : [...current, trait];
    update("personalityTraits", nextTraits);
  };

  let ageLabel = "";
  if (answers.birthdate) {
    try {
      const years = differenceInYears(new Date(), parseISO(answers.birthdate));
      ageLabel = ` (${years} years old)`;
    } catch {
      ageLabel = "";
    }
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-500 mb-1">
          <span>Step {currentStep + 1} of {TOTAL_STEPS}</span>
        </div>
        <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-neon-pink to-neon-purple transition-all duration-300"
            style={{ width: `${((currentStep + 1) / TOTAL_STEPS) * 100}%` }}
          />
        </div>
      </div>

      <div className="animate-slide-up">
        {currentStep === 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-1">When&apos;s your birthday?</h2>
            <p className="text-gray-600 mb-4">We use this to personalize your name.{ageLabel}</p>
            <input
              type="date"
              value={answers.birthdate}
              onChange={(e) => update("birthdate", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-neon-pink focus:outline-none"
            />
          </div>
        )}

        {currentStep === 1 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-1">Favorite color</h2>
            <p className="text-gray-600 mb-4">This will influence your result card theme.</p>
            <div className="grid grid-cols-3 gap-3">
              {favoriteColors.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => update("favoriteColor", c.value)}
                  className={`aspect-square rounded-2xl border-2 transition-all ${
                    answers.favoriteColor === c.value
                      ? "border-neon-pink ring-2 ring-pink-200 scale-105"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  style={{ backgroundColor: c.value }}
                  title={c.label}
                />
              ))}
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-1">Favorite season</h2>
            <p className="text-gray-600 mb-4">Pick one.</p>
            <select
              value={answers.favoriteSeason}
              onChange={(e) => update("favoriteSeason", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-neon-pink focus:outline-none"
            >
              <option value="">Select season</option>
              {seasons.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
        )}

        {currentStep === 3 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-1">Personality traits</h2>
            <p className="text-gray-600 mb-4">Select at least one (tap to select multiple).</p>
            <div className="flex flex-wrap gap-2">
              {personalityTraits.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleTrait(t)}
                  className={`px-4 py-2 rounded-full border-2 text-sm font-medium transition-all ${
                    answers.personalityTraits?.includes(t)
                      ? "border-neon-pink bg-pink-50 text-pink-700"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-1">Vibe & K‑Pop concept</h2>
            <p className="text-gray-600 mb-4">Choose your favorite vibe and K‑Pop aesthetic.</p>
            <p className="text-sm font-medium text-gray-700 mb-2">Vibe</p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {vibeOptions.map((v) => (
                <button
                  key={v.value}
                  type="button"
                  onClick={() => update("favoriteVibe", v.value)}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    answers.favoriteVibe === v.value
                      ? "border-neon-pink bg-pink-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <span className="text-xl mr-2">{v.emoji}</span>
                  {v.label}
                </button>
              ))}
            </div>
            <p className="text-sm font-medium text-gray-700 mb-2">K‑Pop concept</p>
            <div className="grid grid-cols-2 gap-3">
              {kpopConcepts.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => update("kpopConcept", c.value)}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    answers.kpopConcept === c.value
                      ? "border-neon-purple bg-purple-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="font-medium">{c.label}</div>
                  <div className="text-sm text-gray-600">{c.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {currentStep === 5 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-1">Last details</h2>
            <p className="text-gray-600 mb-4">Gender preference, name style, and optional nickname.</p>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gender preference for name</label>
            <select
              value={answers.genderPreference}
              onChange={(e) => update("genderPreference", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-neon-pink focus:outline-none mb-4"
            >
              {genderOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name style</label>
            <select
              value={answers.nameStylePreference}
              onChange={(e) => update("nameStylePreference", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-neon-pink focus:outline-none mb-4"
            >
              {nameStyleOptions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <label className="block text-sm font-medium text-gray-700 mb-1">Country / region</label>
            <select
              value={answers.countryRegion}
              onChange={(e) => update("countryRegion", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-neon-pink focus:outline-none mb-4"
            >
              {countryRegions.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nickname or first name (optional)</label>
            <input
              type="text"
              value={answers.nickname ?? ""}
              onChange={(e) => update("nickname", e.target.value)}
              placeholder="e.g. Alex"
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-neon-pink focus:outline-none mb-2"
            />
            <label className="block text-sm font-medium text-gray-700 mb-1">Optional note</label>
            <input
              type="text"
              value={answers.optionalNote ?? ""}
              onChange={(e) => update("optionalNote", e.target.value)}
              placeholder="Any preference..."
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-neon-pink focus:outline-none"
            />
          </div>
        )}
      </div>

      <div className="flex gap-3 mt-8">
        {currentStep > 0 && (
          <button
            type="button"
            onClick={back}
            className="px-6 py-3 rounded-xl border-2 border-gray-200 text-gray-700 font-medium hover:bg-gray-50"
          >
            Back
          </button>
        )}
        <button
          type="button"
          onClick={next}
          disabled={!canProceed()}
          className="flex-1 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-neon-pink to-neon-purple disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-95 transition-opacity"
        >
          {currentStep === TOTAL_STEPS - 1 ? "See my results" : "Next"}
        </button>
      </div>
    </div>
  );
}
