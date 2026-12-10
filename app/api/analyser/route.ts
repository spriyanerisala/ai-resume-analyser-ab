
import { NextResponse } from "next/server";
import { getData } from "pdf-parse/worker";
import { PDFParse } from "pdf-parse";
import pool from "@/lib/db";
import { analyzeResume } from "@/lib/gemini";

PDFParse.setWorker(getData());

export async function POST(request: Request) {
  let stage = "Starting API";
  let parser: PDFParse | null = null;

  try {
    stage = "Reading FormData";

    const formData = await request.formData();
    const file = formData.get("resume");
    const jobDescription = String(
      formData.get("jobDescription") || ""
    );

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { message: "Please upload your resume" },
        { status: 400 }
      );
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json(
        { message: "Only PDF files are allowed" },
        { status: 400 }
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { message: "PDF size must be less than 5 MB" },
        { status: 400 }
      );
    }

    stage = "Reading PDF";

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    if (
      buffer.length < 5 ||
      buffer.subarray(0, 5).toString() !== "%PDF-"
    ) {
      return NextResponse.json(
        { message: "Invalid PDF file" },
        { status: 400 }
      );
    }

    stage = "Extracting PDF text";

    parser = new PDFParse({
      data: new Uint8Array(buffer),
      useWorkerFetch: false,
      isEvalSupported: false
    });

    const pdfData = await parser.getText();
    const resumeText = pdfData.text;

    await parser.destroy();
    parser = null;

    if (!resumeText || resumeText.trim().length < 50) {
      return NextResponse.json(
        {
          message: "Could not extract sufficient text from PDF"
        },
        { status: 400 }
      );
    }

    stage = "Gemini Analysis";

    const analysis = await analyzeResume(
      resumeText,
      jobDescription
    );

    if (
      !analysis ||
      typeof analysis.atsScore !== "number" ||
      !analysis.candidateName
    ) {
      throw new Error("Invalid Gemini analysis response");
    }

    stage = "TiDB Database Insert";

    const [dbResult] = await pool.execute(
      `INSERT INTO ai_resume_analyser
      (
        candidate_name,
        resume_filename,
        job_description,
        resume_text,
        ats_score,
        analysis_json
      )
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        analysis.candidateName,
        file.name,
        jobDescription,
        resumeText,
        analysis.atsScore,
        JSON.stringify(analysis)
      ]
    );

    const insertResult = dbResult as {
      insertId: number | bigint;
    };

    return NextResponse.json({
      success: true,
      message: "Resume analyzed successfully",
      analysisId: String(insertResult.insertId),
      analysis
    });

  } catch (error) {
    console.error("FAILED STAGE:", stage);
    console.error("API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong while analyzing resume",
        failedStage: stage,
        error: error instanceof Error
          ? error.message
          : String(error)
      },
      { status: 500 }
    );

  } finally {
    if (parser) {
      await parser.destroy().catch(console.error);
    }
  }
}
