"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  ArrowRight,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { CandidateFormData } from "@/types/candidate";

// ─── Zod Schema ──────────────────────────────────────────────────────────────

const schema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Must be a valid email address"),
  phone: z.string().min(1, "Phone number is required"),
  roleAppliedFor: z.string().min(1),
  yearsOfExperience: z.string().min(1, "Please select your experience"),
  portfolioLink: z.string().optional(),
  githubLink: z.string().optional(),
  coverNote: z.string().min(1, "Cover note is required"),
});

// ─── Field ────────────────────────────────────────────────────────────────────

interface FieldProps {
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}

function Field({ label, error, optional, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-(--muted)">
        {label}
        {optional && (
          <span className="normal-case tracking-normal font-normal text-[11px] text-(--muted) opacity-50">
            optional
          </span>
        )}
      </label>
      {children}
      <AnimatePresence mode="wait">
        {error && (
          <motion.p
            key={error}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="text-[11px] text-(--accent) font-medium flex items-center gap-1"
          >
            <AlertCircle className="w-3 h-3 shrink-0" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputBase = (hasError?: boolean) =>
  cn(
    "w-full bg-transparent border-b py-2.5 px-0",
    "text-sm text-(--charcoal) placeholder:text-(--border-hover) font-light",
    "focus:outline-none transition-colors duration-200",
    hasError
      ? "border-(--accent)"
      : "border-(--border) focus:border-(--charcoal)",
  );

// ─── Section Header ───────────────────────────────────────────────────────────

function Section({
  step,
  title,
  children,
}: {
  step: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="px-8 py-7">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-[10px] font-bold tracking-[0.2em] text-(--accent) opacity-70">
          {step}
        </span>
        <div className="flex-1 h-px bg-(--border)" />
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-(--muted)">
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}

// ─── Success Screen ───────────────────────────────────────────────────────────

function SuccessScreen({ name }: { name: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center py-20 px-8 text-center"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 280, damping: 22 }}
        className="w-16 h-16 rounded-full bg-(--accent-light) flex items-center justify-center mb-7"
      >
        <CheckCircle2 className="w-8 h-8 text-(--accent)" strokeWidth={1.5} />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.4 }}
        className="font-['Cormorant_Garamond'] text-[2rem] font-medium text-(--charcoal) mb-3 leading-tight"
      >
        You&rsquo;re all set, {name.split(" ")[0]}!
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.4 }}
        className="text-(--muted) text-sm font-light max-w-70 leading-relaxed"
      >
        Your application has been submitted. We&rsquo;ll review it and get back
        to you within 3–5 business days.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-10 flex items-center gap-2 text-xs text-(--muted) opacity-50"
      >
        <Sparkles className="w-3 h-3" />
        <span>We look forward to speaking with you.</span>
      </motion.div>
    </motion.div>
  );
}

// ─── Error Banner ─────────────────────────────────────────────────────────────

function ErrorBanner({ message }: { message: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-8 mb-2 flex items-center gap-2 rounded-lg bg-(--accent-light) border border-(--accent) px-4 py-3 text-sm text-(--accent)"
    >
      <AlertCircle className="w-4 h-4 shrink-0" />
      {message}
    </motion.div>
  );
}

// ─── Main Form ────────────────────────────────────────────────────────────────

export default function CandidateForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CandidateFormData>({
    resolver: zodResolver(schema),
    defaultValues: { roleAppliedFor: "Frontend Developer" },
  });

  const onSubmit = async (data: CandidateFormData) => {
    setSubmitError("");
    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        setSubmitError(
          json.message ?? "Something went wrong. Please try again.",
        );
        return;
      }

      setSubmittedName(data.fullName);
      setSubmitted(true);
    } catch {
      setSubmitError(
        "Network error. Please check your connection and try again.",
      );
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      {/* ── Page Header ────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10"
      >
        <div className="flex items-center gap-3 mb-9">
          <Image
            src="/25th-logo.png"
            alt="25th & Staffing"
            width={50}
            height={50}
            className="shrink-0"
            priority
          />
        </div>

        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-(--accent) mb-2">
          Open Role
        </p>

        <h1 className="font-['Cormorant_Garamond'] text-5xl font-medium leading-[1.1] text-(--charcoal) mb-3">
          Frontend Developer
        </h1>

        <p className="text-(--muted) text-md font-light">
          [Next.js · React · UI Systems]
        </p>

        {/* only show subtitle when form is visible */}
        <AnimatePresence>
          {!submitted && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="text-(--muted) text-sm font-light mt-1"
            >
              Fill in the form below to apply.
            </motion.p>
          )}
        </AnimatePresence>

        <div className="mt-5 h-px bg-linear-to-r from-(--accent) via-(--border) to-transparent" />
      </motion.div>

      {/* ── Card ───────────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white rounded-2xl shadow-[0_2px_40px_rgba(0,0,0,0.07)] overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {/* Success */}
          {submitted ? (
            <SuccessScreen key="success" name={submittedName} />
          ) : (
            <motion.form
              key="form"
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit(onSubmit)}
              noValidate
            >
              {/* 01 — Personal Info */}
              <Section step="01" title="Personal Info">
                <div className="flex flex-col gap-6">
                  <Field label="Full Name" error={errors.fullName?.message}>
                    <input
                      {...register("fullName")}
                      type="text"
                      placeholder="Ahmad Taiwo"
                      autoComplete="name"
                      className={inputBase(!!errors.fullName)}
                    />
                  </Field>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Field label="Email Address" error={errors.email?.message}>
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="taiwo@example.com"
                        autoComplete="email"
                        className={inputBase(!!errors.email)}
                      />
                    </Field>

                    <Field label="Phone Number" error={errors.phone?.message}>
                      <input
                        {...register("phone")}
                        type="tel"
                        placeholder="+(234) 801-234-5678"
                        autoComplete="tel"
                        className={inputBase(!!errors.phone)}
                      />
                    </Field>
                  </div>
                </div>
              </Section>

              {/* 02 — Professional Details */}
              <Section step="02" title="Professional Details">
                <div className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Field label="Role Applied For">
                      <input
                        {...register("roleAppliedFor")}
                        type="text"
                        readOnly
                        className={cn(
                          inputBase(),
                          "text-(--muted) cursor-default",
                        )}
                      />
                    </Field>

                    <Field
                      label="Years of Experience"
                      error={errors.yearsOfExperience?.message}
                    >
                      <select
                        {...register("yearsOfExperience")}
                        defaultValue=""
                        className={cn(
                          inputBase(!!errors.yearsOfExperience),
                          "cursor-pointer appearance-none",
                        )}
                      >
                        <option value="" disabled>
                          Select range
                        </option>
                        <option value="0-1">Less than 1 year</option>
                        <option value="1-2">1–2 years</option>
                        <option value="2-4">2–4 years</option>
                        <option value="4-6">4–6 years</option>
                      </select>
                    </Field>
                  </div>

                  <Field label="Portfolio Link" optional>
                    <input
                      {...register("portfolioLink")}
                      type="url"
                      placeholder="https://yourportfolio.com"
                      className={inputBase()}
                    />
                  </Field>

                  <Field label="GitHub" optional>
                    <input
                      {...register("githubLink")}
                      type="url"
                      placeholder="https://github.com/yourhandle"
                      className={inputBase()}
                    />
                  </Field>
                </div>
              </Section>

              {/* 03 — Cover Note */}
              <Section step="03" title="Cover Note">
                <Field
                  label="Tell us about yourself"
                  error={errors.coverNote?.message}
                >
                  <textarea
                    {...register("coverNote")}
                    rows={5}
                    placeholder="Share why you're excited about this role, what you'd bring to the team, and any highlights from your work..."
                    className={cn(
                      "w-full rounded-xl border p-4 text-sm font-light bg-(--cream)",
                      "text-(--charcoal) placeholder:text-(--border-hover)",
                      "resize-none leading-relaxed focus:outline-none transition-colors duration-200",
                      errors.coverNote
                        ? "border-(--accent)"
                        : "border-(--border) focus:border-(--charcoal)",
                    )}
                  />
                </Field>
              </Section>

              {/* Error Banner */}
              {submitError && <ErrorBanner message={submitError} />}

              {/* Submit */}
              <div className="px-8 pb-8">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={cn(
                    "w-full flex items-center justify-center gap-2.5",
                    "bg-(--charcoal) text-white rounded-xl py-3.5 text-sm font-medium tracking-wide",
                    "hover:opacity-90 active:scale-[0.99] transition-all duration-150",
                    "disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100",
                  )}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting…
                    </>
                  ) : (
                    <>
                      Submit Application
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-center text-[11px] text-(--muted) opacity-30"
      >
        © {new Date().getFullYear()} {""}· 25th &amp; Staffing · All rights
        reserved
      </motion.p>
    </div>
  );
}
