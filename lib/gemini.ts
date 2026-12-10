import "server-only";

import { GoogleGenAI } from "@google/genai";
import type { ResumeAnalysis } from "@/types/analysis";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function analyzeResume(
  resumeText: string,
  jobDescription: string
): Promise<ResumeAnalysis> {

  const prompt = `
You are an expert ATS resume analyzer and technical interviewer.

Analyze the following resume against the provided job description.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription || "No job description provided. Analyze as a general software engineering resume."}

Return a detailed analysis.

Rules:

1. ATS score must be between 0 and 100.
2. Evaluate skills, experience, education, projects and keywords.
3. Do not invent qualifications or experience.
4. Identify genuine strengths and weaknesses.
5. Generate exactly 5 easy interview questions.
6. Generate exactly 5 medium interview questions.
7. Generate exactly 5 hard interview questions.
8. Include a suitable answer for every question.
9. Questions must be relevant to the resume and target job.
10. If information is missing, clearly mention that.
11. Do not assume missing skills are present.
12. When no job description is provided, use general software engineering criteria.

Return the response in the requested JSON structure.
`;

  const response = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || "gemini-2.5-flash",

    contents: prompt,

    config: {
      responseMimeType: "application/json",

      responseSchema: {
        type: "OBJECT",

        properties: {
          candidateName: {
            type: "STRING"
          },

          atsScore: {
            type: "INTEGER"
          },

          summary: {
            type: "STRING"
          },

          strengths: {
            type: "ARRAY",
            items: { type: "STRING" }
          },

          weaknesses: {
            type: "ARRAY",
            items: { type: "STRING" }
          },

          technicalSkills: {
            type: "ARRAY",
            items: { type: "STRING" }
          },

          softSkills: {
            type: "ARRAY",
            items: { type: "STRING" }
          },

          matchedKeywords: {
            type: "ARRAY",
            items: { type: "STRING" }
          },

          missingKeywords: {
            type: "ARRAY",
            items: { type: "STRING" }
          },

          experienceAnalysis: {
            type: "STRING"
          },

          educationAnalysis: {
            type: "STRING"
          },

          improvements: {
            type: "ARRAY",
            items: { type: "STRING" }
          },

          interviewQuestions: {
            type: "OBJECT",

            properties: {
              easy: {
                type: "ARRAY",
                items: {
                  type: "OBJECT",
                  properties: {
                    question: { type: "STRING" },
                    answer: { type: "STRING" }
                  },
                  required: ["question", "answer"]
                }
              },

              medium: {
                type: "ARRAY",
                items: {
                  type: "OBJECT",
                  properties: {
                    question: { type: "STRING" },
                    answer: { type: "STRING" }
                  },
                  required: ["question", "answer"]
                }
              },

              hard: {
                type: "ARRAY",
                items: {
                  type: "OBJECT",
                  properties: {
                    question: { type: "STRING" },
                    answer: { type: "STRING" }
                  },
                  required: ["question", "answer"]
                }
              }
            },

            required: ["easy", "medium", "hard"]
          }
        },

        required: [
          "candidateName",
          "atsScore",
          "summary",
          "strengths",
          "weaknesses",
          "technicalSkills",
          "softSkills",
          "matchedKeywords",
          "missingKeywords",
          "experienceAnalysis",
          "educationAnalysis",
          "improvements",
          "interviewQuestions"
        ]
      }
    }
  });

  if (!response.text) {
    throw new Error("Gemini returned an empty response");
  }

  const result = JSON.parse(response.text) as ResumeAnalysis;

  if (
    !Number.isInteger(result.atsScore) ||
    result.atsScore < 0 ||
    result.atsScore > 100
  ) {
    throw new Error("Invalid ATS score");
  }

  if (
    result.interviewQuestions.easy.length !== 5 ||
    result.interviewQuestions.medium.length !== 5 ||
    result.interviewQuestions.hard.length !== 5
  ) {
    throw new Error("Gemini did not generate exactly 15 questions");
  }

  return result;
}