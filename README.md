# Candidate Application UI

> Frontend Developer Assessment — 25th & Staffing  
> Built with Next.js · TypeScript · Tailwind CSS v4

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?style=flat-square&logo=tailwindcss)

---

## Live Demo

🔗 **[https://candidate-app-beryl.vercel.app/](#)**
📦 **[https://github.com/Solataiwo-15/candidate-app](#)**

---

## Overview

A polished, production-ready candidate application form for the Frontend Developer role at 25th & Staffing. Built to satisfy all five assessment requirements:

1. **Next.js with TypeScript** — App Router, fully typed
2. **Tailwind CSS styling** — v4 with custom design tokens
3. **Form handling** — react-hook-form + zod validation
4. **Loading, error, and empty states** — all covered
5. **Clean component structure** — modular, isolated components

---

## Features

- 🎨 **Custom design system** — warm cream palette, Cormorant Garamond serif headings, DM Sans body
- ✅ **Client + server validation** — zod schema runs on both sides
- 🔌 **Real API route** — `POST /api/apply` with typed request/response
- 💬 **Animated error messages** — per-field inline feedback with framer-motion
- ⏳ **Loading state** — spinner + disabled button during submission
- 🚨 **Error state** — global error banner for API/network failures
- 🎉 **Success screen** — animated confirmation with applicant's first name
- 📱 **Fully responsive** — mobile-first, collapses gracefully on small screens
- 🔒 **Pre-filled role** — "Frontend Developer" is locked and read-only

---

## Form Fields

| Field               | Required | Notes                 |
| ------------------- | -------- | --------------------- |
| Full Name           | ✅       | Cannot be empty       |
| Email Address       | ✅       | Must contain `@`      |
| Phone Number        | ✅       | Cannot be empty       |
| Role Applied For    | —        | Pre-filled, read-only |
| Years of Experience | ✅       | Dropdown selector     |
| Portfolio Link      | Optional | URL format            |
| GitHub              | Optional | URL format            |
| Cover Note          | ✅       | Cannot be empty       |

---

## Tech Stack

| Package                   | Purpose                             |
| ------------------------- | ----------------------------------- |
| `next` 14                 | App Router framework                |
| `typescript`              | Type safety                         |
| `tailwindcss` v4          | Utility-first styling               |
| `react-hook-form`         | Performant form state               |
| `zod`                     | Schema validation (client + server) |
| `@hookform/resolvers`     | Bridges zod ↔ react-hook-form       |
| `framer-motion`           | Animations and transitions          |
| `lucide-react`            | Icons                               |
| `clsx` + `tailwind-merge` | Conditional class merging           |

---

## Project Structure

```
candidate-app/
├── public/
│   └── logo.svg                  # Company logo
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── apply/
│   │   │       └── route.ts      # POST /api/apply — server-side handler
│   │   ├── globals.css           # Tailwind v4 + @theme design tokens
│   │   ├── layout.tsx            # Root layout + metadata
│   │   └── page.tsx              # Home page
│   ├── components/
│   │   └── CandidateForm.tsx     # Main form + sub-components
│   ├── lib/
│   │   └── utils.ts              # cn() utility (clsx + twMerge)
│   └── types/
│       └── candidate.ts          # CandidateFormData interface
├── .gitignore
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## API

### `POST /api/apply`

Accepts a JSON body with candidate details, validates server-side with Zod, and returns a structured response.

**Request body:**

```json
{
  "fullName": "Ahmad Taiwo",
  "email": "taiwo@example.com",
  "phone": "+234 801 234 5678",
  "roleAppliedFor": "Frontend Developer",
  "yearsOfExperience": "2-4",
  "portfolioLink": "https://ahmadtai.com",
  "githubLink": "https://github.com/ahmadtai",
  "coverNote": "I'm excited about this role because..."
}
```

**Success response `201`:**

```json
{
  "success": true,
  "message": "Application received successfully",
  "data": {
    "applicant": "Ahmad Taiwo",
    "role": "Frontend Developer",
    "submittedAt": "2026-04-30T23:26:57.850Z"
  }
}
```

**Validation error `400`:**

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "email": ["Must be a valid email address"]
  }
}
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/candidate-app.git
cd candidate-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

---

## Deployment

This project is optimised for deployment on **Vercel**.

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. Click **Deploy** — no configuration needed

---

## Design Decisions

**Why `react-hook-form` over controlled state?**  
It avoids re-rendering the entire form on every keystroke. Validation only triggers on submit (then on change after first attempt), giving a clean UX.

**Why Tailwind v4?**  
The project was scaffolded with `create-next-app` which ships with v4. The new `@theme {}` block in CSS replaces `tailwind.config.ts`, keeping configuration co-located with styles.

**Why Zod on both sides?**  
A single source of truth for validation rules. The client schema gives instant feedback; the server schema ensures the API can never accept invalid data regardless of how it's called.

---

## Author

Built as part of the 25th & Staffing Frontend Developer assessment.
