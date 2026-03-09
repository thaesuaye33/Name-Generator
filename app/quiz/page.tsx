"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { QuizFlow } from "@/components/QuizFlow";
import type { QuizAnswers } from "@/lib/types";
import { generateResults } from "@/lib/nameGenerator";

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);

  const handleComplete = (answers: QuizAnswers) => {
    const results = generateResults(answers);
    const params = new URLSearchParams();
    params.set("data", btoa(encodeURIComponent(JSON.stringify(results))));
    router.push(`/results?${params.toString()}`);
  };

  return (
    <main className="min-h-screen px-4 py-8 pb-24">
      <QuizFlow
        currentStep={step}
        onStepChange={setStep}
        onComplete={handleComplete}
      />
    </main>
  );
}
