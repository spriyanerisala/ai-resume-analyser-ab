
"use client";

import { useState } from "react";
import type { ResumeAnalysis } from "@/types/analysis";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    if (!file) {
      setError("Please select your resume PDF.");
      return;
    }

    if (file.type !== "application/pdf") {
      setError("Only PDF files are allowed.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("jobDescription", jobDescription);

      const response = await fetch("/api/analyser", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Analysis failed");
      }

      if (!data.analysis || typeof data.analysis !== "object") {
        throw new Error("Invalid analysis response");
      }

      setAnalysis(data.analysis as ResumeAnalysis);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setFile(null);
    setJobDescription("");
    setAnalysis(null);
    setError("");
  }

  return (
    <main className="min-h-screen bg-[#080B16] text-white">
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#080B16]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-xl font-bold shadow-lg shadow-indigo-500/20">
              R
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">
                Resume<span className="text-indigo-400">AI</span>
              </h1>
              <p className="text-[10px] tracking-[2px] text-slate-500">
                SMART CAREER INSIGHTS
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
            <a href="#analyzer" className="transition hover:text-white">
              Analyzer
            </a>
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#results" className="transition hover:text-white">
              Results
            </a>
          </div>

          <a
            href="#analyzer"
            className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold transition hover:bg-indigo-500"
          >
            Get Started
          </a>
        </div>
      </nav>

      <section className="relative overflow-hidden px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-4 py-2 text-xs font-medium text-indigo-300">
            <span className="h-2 w-2 rounded-full bg-green-400" />
            AI-Powered Resume Intelligence
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
            Your Resume.
            <br />
            Your Career.
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
              Your Next Opportunity.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-slate-400 sm:text-lg">
            Unlock your career potential with AI-powered resume analysis.
            Discover your ATS score, identify skill gaps, and prepare for
            your next interview.
          </p>

          <a
            href="#analyzer"
            className="mt-9 inline-flex items-center justify-center gap-3 rounded-xl bg-indigo-600 px-7 py-4 font-semibold shadow-xl shadow-indigo-600/20 transition hover:-translate-y-1 hover:bg-indigo-500"
          >
            Analyze My Resume
            <span>→</span>
          </a>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-xs text-slate-500 sm:text-sm">
            <span>✓ AI-Powered Analysis</span>
            <span>✓ Instant Insights</span>
            <span>✓ Interview Preparation</span>
          </div>
        </div>
      </section>

      <section id="features" className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[3px] text-indigo-400">
              Powerful Features
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Everything you need to stand out
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: "◈",
                title: "ATS Score",
                description:
                  "Understand how well your resume performs against applicant tracking systems.",
              },
              {
                icon: "✧",
                title: "AI Insights",
                description:
                  "Discover your strengths, weaknesses, and opportunities for improvement.",
              },
              {
                icon: "⌘",
                title: "Skill Matching",
                description:
                  "Identify matched and missing keywords based on your target job description.",
              },
              {
                icon: "▤",
                title: "Resume Feedback",
                description:
                  "Get actionable suggestions to improve your resume and presentation.",
              },
              {
                icon: "✳",
                title: "Interview Questions",
                description:
                  "Prepare with easy, medium, and hard questions generated from your resume.",
              },
              {
                icon: "◎",
                title: "Career Insights",
                description:
                  "Review your technical skills, soft skills, experience, and education.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-white/10 bg-[#101526] p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:bg-[#141B30]"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15 text-2xl text-indigo-400">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="analyzer" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[3px] text-indigo-400">
              Start Your Analysis
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Analyze your resume
            </h2>
            <p className="mt-4 text-sm text-slate-400 sm:text-base">
              Upload your PDF and let AI discover your career potential.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#101526] p-5 shadow-2xl shadow-black/20 sm:p-9">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-xl text-indigo-400">
                ↑
              </div>
              <div>
                <h3 className="font-semibold">Upload your resume</h3>
                <p className="text-xs text-slate-500">
                  PDF format · Maximum 5 MB
                </p>
              </div>
            </div>

            <label
              htmlFor="resume"
              className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-700 bg-[#0B1020] px-5 py-12 text-center transition hover:border-indigo-500 hover:bg-indigo-500/5 sm:py-16"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/15 text-3xl text-indigo-400">
                ⇧
              </div>

              <p className="font-semibold">
                Click to upload your resume
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Select your PDF file from your device
              </p>

              <span className="mt-5 rounded-lg border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium">
                Browse Files
              </span>

              <input
                id="resume"
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={(e) => {
                  setFile(e.target.files?.[0] || null);
                  setError("");
                  setAnalysis(null);
                }}
              />
            </label>

            {file && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-green-500/20 bg-green-500/5 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="text-2xl">📄</span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-green-400">
                      {file.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFile(null)}
                  className="text-sm text-red-400 hover:text-red-300"
                >
                  Remove
                </button>
              </div>
            )}

            <div className="mt-8">
              <label
                htmlFor="jobDescription"
                className="mb-3 block text-sm font-semibold"
              >
                Job Description
                <span className="ml-2 font-normal text-slate-500">
                  (Optional)
                </span>
              </label>

              <textarea
                id="jobDescription"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste your target job description here..."
                className="min-h-40 w-full resize-y rounded-xl border border-slate-700 bg-[#0B1020] p-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400"
              >
                {error}
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-4 font-semibold shadow-lg shadow-indigo-600/20 transition hover:from-indigo-500 hover:to-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Analyzing your resume...
                </>
              ) : (
                <>
                  ✧ Analyze Resume
                  <span>→</span>
                </>
              )}
            </button>

            <p className="mt-4 text-center text-xs text-slate-500">
              Your resume is processed securely by the analysis API.
            </p>
          </div>
        </div>
      </section>

      {analysis && (
        <section id="results" className="scroll-mt-24 px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[3px] text-indigo-400">
                  AI Report
                </p>
                <h2 className="mt-2 text-3xl font-bold">
                  Resume Analysis Results
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Your personalized career insights.
                </p>
              </div>

              <button
                onClick={resetForm}
                className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold transition hover:border-indigo-500 hover:bg-indigo-500/10"
              >
                New Analysis +
              </button>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-600/20 to-violet-600/5 p-7 lg:col-span-1">
                <p className="text-sm text-slate-400">Your ATS Score</p>
                <div className="mt-5 flex items-end gap-2">
                  <span className="text-6xl font-bold text-indigo-300">
                    {typeof analysis.atsScore === "number"
                      ? analysis.atsScore
                      : "N/A"}
                  </span>
                  <span className="mb-2 text-slate-400">/ 100</span>
                </div>
                <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-400"
                    style={{
                      width: `${Math.max(0, Math.min(100, Number(analysis.atsScore) || 0))}%`,
                    }}
                  />
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-300">
                  {analysis.summary || "No summary available."}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#101526] p-7 lg:col-span-2">
                <h3 className="text-lg font-semibold">Candidate Overview</h3>
                <p className="mt-4 text-2xl font-bold">
                  {analysis.candidateName || "Candidate"}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Review your resume insights below and use the recommendations
                  to improve your job application.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  <MiniStat label="Strengths" value={analysis.strengths?.length} />
                  <MiniStat label="Skills" value={analysis.technicalSkills?.length} />
                  <MiniStat label="Improvements" value={analysis.improvements?.length} />
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <ResultSection title="Strengths" items={analysis.strengths} />
              <ResultSection title="Weaknesses" items={analysis.weakness} />
              <ResultSection title="Technical Skills" items={analysis.technicalSkills} />
              <ResultSection title="Soft Skills" items={analysis.softSkills} />
              <ResultSection title="Matched Keywords" items={analysis.matchedKeywords} />
              <ResultSection title="Missing Keywords" items={analysis.missingKeywords} />
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <TextSection
                title="Experience Analysis"
                content={analysis.experienceAnalysis}
              />
              <TextSection
                title="Education Analysis"
                content={analysis.educationAnalysis}
              />
            </div>

            <div className="mt-6">
              <ResultSection
                title="Resume Improvements"
                items={analysis.improvements}
              />
            </div>

            <div className="mt-12">
              <div className="mb-7">
                <p className="text-sm font-semibold uppercase tracking-[3px] text-indigo-400">
                  Interview Preparation
                </p>
                <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                  Get ready for your next interview
                </h3>
              </div>

              <div className="grid gap-5 lg:grid-cols-3">
                <InterviewSection
                  title="Easy Questions"
                  questions={analysis.interviewQuestions?.easy}
                />
                <InterviewSection
                  title="Medium Questions"
                  questions={analysis.interviewQuestions?.medium}
                />
                <InterviewSection
                  title="Hard Questions"
                  questions={analysis.interviewQuestions?.hard}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      <footer className="border-t border-white/10 px-5 py-9 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-bold">
              Resume<span className="text-indigo-400">AI</span>
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Intelligent insights for your career.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            © 2026 ResumeAI. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

function MiniStat({
  label,
  value,
}: {
  label: string;
  value?: number;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
      <p className="text-2xl font-bold text-indigo-300">
        {value ?? 0}
      </p>
      <p className="mt-1 text-xs text-slate-400">{label}</p>
    </div>
  );
}

function ResultSection({
  title,
  items,
}: {
  title: string;
  items?: string[];
}) {
  const safeItems = Array.isArray(items) ? items : [];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#101526] p-6">
      <h3 className="mb-5 text-lg font-semibold">{title}</h3>
      {safeItems.length > 0 ? (
        <ul className="space-y-3">
          {safeItems.map((item, index) => (
            <li key={index} className="flex gap-3 text-sm leading-6 text-slate-300">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-500">No information available.</p>
      )}
    </div>
  );
}

function TextSection({
  title,
  content,
}: {
  title: string;
  content?: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101526] p-6">
      <h3 className="mb-4 text-lg font-semibold">{title}</h3>
      <p className="text-sm leading-7 text-slate-400">
        {content || "No information available."}
      </p>
    </div>
  );
}

function InterviewSection({
  title,
  questions,
}: {
  title: string;
  questions?: {
    question: string;
    answer: string;
  }[];
}) {
  const safeQuestions = Array.isArray(questions) ? questions : [];

  return (
    <div className="rounded-2xl border border-white/10 bg-[#101526] p-6">
      <h3 className="mb-6 text-lg font-semibold">{title}</h3>

      {safeQuestions.length > 0 ? (
        <div className="space-y-6">
          {safeQuestions.map((item, index) => (
            <div
              key={index}
              className="border-b border-white/10 pb-5 last:border-0 last:pb-0"
            >
              <p className="text-sm font-semibold leading-6 text-white">
                <span className="mr-2 text-indigo-400">
                  {String(index + 1).padStart(2, "0")}.
                </span>
                {item.question || "No question available"}
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-400">
                {item.answer || "No answer available."}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">
          No interview questions available.
        </p>
      )}
    </div>
  );
}
