import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

// ─── Validation Schema (mirrors the client) ───────────────────────────────────

const schema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Must be a valid email address"),
  phone: z.string().min(1, "Phone number is required"),
  roleAppliedFor: z.string().min(1, "Role is required"),
  yearsOfExperience: z.string().min(1, "Years of experience is required"),
  portfolioLink: z.string().optional(),
  githubLink: z.string().optional(),
  coverNote: z.string().min(1, "Cover note is required"),
});

// ─── POST /api/apply ──────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate payload
    const result = schema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = result.data;

    // ── Mock persistence ──────────────────────────────────────────────────────
    // In production: save to a database (Prisma, Supabase, etc.)
    // or forward to an ATS (Greenhouse, Lever, Workable, etc.)
    console.log("📋 New candidate application received:", {
      name: data.fullName,
      email: data.email,
      role: data.roleAppliedFor,
      experience: data.yearsOfExperience,
      submittedAt: new Date().toISOString(),
    });

    // Simulate processing delay (remove in production)
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json(
      {
        success: true,
        message: "Application received successfully",
        data: {
          applicant: data.fullName,
          role: data.roleAppliedFor,
          submittedAt: new Date().toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Error processing application:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}