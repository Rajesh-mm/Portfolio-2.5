import type { StaticImageData } from "next/image";

// Static ES imports (case-exact capital "P" in Projects for Linux/Vercel builds)
import resolveAiCover from "@/components/Projects/resolveai/ResolveAI Cover Frame (Refined).png";
import resolveAiResearch from "@/components/Projects/resolveai/Research, Problem & Personas (Refined).png";
import resolveAiFlows from "@/components/Projects/resolveai/User Flows & Edge Cases (Refined).png";
import resolveAiTokens from "@/components/Projects/resolveai/ResolveAI Tokens (Refined).png";

import auraOneCover from "@/components/Projects/aura-one/AURA One — Case Study Cover & Executive Brief.png";
import auraOneArchetypes from "@/components/Projects/aura-one/AURA One — Brand Friction & Buyer Archetypes (Page 01).png";
import auraOneLogic from "@/components/Projects/aura-one/AURA One — Configurator Logic & Edge Cases (Page 02).png";
import auraOneTokens from "@/components/Projects/aura-one/AURA One — Editorial Design System & Tokens (Page 03).png";

export type ProjectSlide = {
  label: string;
  title: string;
  caption: string;
  image: StaticImageData;
  alt: string;
};

export type ProjectMetric = {
  label: string;
  value: string;
  detail?: string;
};

export type ProjectDesignSwatch = {
  name: string;
  hex: string;
  usage: string;
};

export type ProjectDesignSystem = {
  colors: ProjectDesignSwatch[];
  typography: string;
  notes: string;
};

export type Project = {
  slug: string;
  number: string;
  year: string;
  visible: boolean;
  archivedReason?: string;
  category: string;
  subCategory: string;
  title: string;
  tagline: string;
  summary?: string;
  disclaimer?: string;
  problem: string;
  approach: string;
  impact: string;
  tags: string[];
  role: string;
  company: string;
  tools: string;
  status: string;
  livePrototypeUrl?: string;
  figmaFileUrl?: string;
  coverImage?: StaticImageData;
  coverAlt?: string;
  slides?: ProjectSlide[];
  metrics?: ProjectMetric[];
  designSystem?: ProjectDesignSystem;
  overview: string;
  context: string;
  painPoints: { id: string; title: string; description: string }[];
  decisions: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  insight: string;
  outcomes: string[];
  accentColor: string;
};

export const projects: Project[] = [
  {
    slug: "resolveai",
    number: "01",
    year: "2026",
    visible: true,
    category: "B2B SaaS UX Case Study",
    subCategory: "AI Triage · 3-Pane Workspace",
    title: "ResolveAI — AI-Assisted Support & Refund Triage Workspace",
    tagline:
      "3-pane support and refund triage workspace for D2C/e-commerce agents reducing manual policy checks and unnecessary escalations.",
    summary:
      "3-pane support and refund triage workspace for D2C/e-commerce agents (Ananya Sharma / Agent Queue, Vikram Rao / Lead Escalations). Reduces manual cross-checking across order history, delivery proofs, and refund policies with AI Triage Brief citations, <65% low-confidence human-in-the-loop gates, inline override logging, and Undo toast flows.",
    problem:
      "Support specialists spent 4–6 minutes per ticket manually cross-checking order history, delivery proofs, and refund policies across 3–4 disconnected tools.",
    approach:
      "3-pane workspace uniting queue, conversation + AI Triage Brief citations, and Order Inspector, with <65% low-confidence gates and inline override logging.",
    impact:
      "Target AHT 5.5m → <2.5m (simulated 2.1m in workspace preview), WCAG AA verified tokens, and auditable AI-to-human escalation.",
    tags: ["B2B SaaS", "AI Workflow", "Design Systems", "WCAG AA"],
    role: "UX Designer",
    company: "UX Case Study · D2C / E-commerce Support Ops",
    tools: "Figma, Figma Make, Design Systems",
    status: "Interactive Prototype",
    livePrototypeUrl:
      "https://www.figma.com/make/iOfeb0HERgUHGpaSTVzUx2/ResolveAI-Triage-Workspace?t=3mIWLarVMilu10eI-20&fullscreen=1",
    figmaFileUrl:
      "https://www.figma.com/design/iAcPWkW0MtuwGglYVoYEzv/ResolveAI-%E2%80%94-AI-Support-Triage-Workspace?node-id=1-5&t=MeyA00IrNtMoPllO-1",
    coverImage: resolveAiCover,
    coverAlt:
      "ResolveAI — AI-Assisted Support & Refund Triage Workspace cover showing the 3-pane triage interface",
    metrics: [
      {
        label: "Target AHT",
        value: "5.5m → <2.5m",
        detail: "Simulated 2.1m in workspace preview",
      },
      {
        label: "Architecture",
        value: "3-Pane Triage Layout",
        detail: "Queue · Conversation & AI Brief · Order Inspector",
      },
      {
        label: "Accessibility",
        value: "WCAG AA Verified",
        detail: "Inter + JetBrains Mono · #4F46E5 & #7C3AED",
      },
    ],
    designSystem: {
      colors: [
        { name: "Brand Indigo", hex: "#4F46E5", usage: "Primary CTAs, active tabs & brand accent" },
        { name: "AI Accent", hex: "#7C3AED", usage: "AI Triage Brief, citations & tone pills" },
        { name: "Canvas", hex: "#F8FAFC", usage: "Workspace canvas, panes & subtle surfaces" },
        { name: "Primary Ink", hex: "#0F172A", usage: "Headings, body text & high-contrast data" },
      ],
      typography: "Inter (Display, Body & Labels) + JetBrains Mono (Order IDs, SLA & Confidence Metadata)",
      notes: "WCAG AA contrast (≥4.5:1) verified across text/muted (#64748B on #FFFFFF / #F8FAFC) and AI states (#7C3AED accent & #0F172A ink on #F5F3FF). 4px/8px grid, 12px card radius, 8px control radius.",
    },
    slides: [
      {
        label: "Page 01",
        title: "Research, Problem & Personas",
        caption:
          "Context framing for D2C/e-commerce agents handling 60–90 tickets/shift, contrasting Ananya Sharma (Agent Queue) and Vikram Rao (Lead Escalations) alongside target success metrics.",
        image: resolveAiResearch,
        alt: "ResolveAI Research, Problem & Personas slide featuring Ananya Sharma and Vikram Rao personas and AHT success metrics",
      },
      {
        label: "Page 02",
        title: "User Flows & Edge Cases",
        caption:
          "End-to-end 5-step triage flow highlighting the AI verification checkpoint, <65% low-confidence human-in-the-loop gate, inline override logging, AI loading skeletons, and empty queue states.",
        image: resolveAiFlows,
        alt: "ResolveAI User Flows & Edge Cases slide showing the 5-step primary flow and low-confidence, loading, override, and empty states",
      },
      {
        label: "Page 03",
        title: "Design System & Tokens",
        caption:
          "Complete color semantics, Inter + JetBrains Mono typography scale, spacing/radii tokens, and WCAG AA contrast verification.",
        image: resolveAiTokens,
        alt: "ResolveAI Design System & Tokens slide showing semantic color palette, typography scale, spacing, and WCAG AA badge",
      },
    ],
    overview:
      "ResolveAI is a 3-pane support and refund triage workspace designed for D2C/e-commerce support teams handling 60–90 tickets per shift. It brings together the prioritized Ticket Queue (Ananya Sharma / Agent Queue and Vikram Rao / Lead Escalations), the Conversation thread with cited AI Triage Briefs, and a live Order Inspector in a single screen.",
    context:
      "Agents previously toggled across 3–4 disconnected order, courier, and policy tools for every refund claim. Slow verification inflated Average Handle Time (AHT) and CSAT risk, while black-box AI drafts created distrust and QA errors.",
    painPoints: [
      {
        id: "01",
        title: "Constant tab-switching",
        description:
          "Agents spent 4–6 minutes per ticket cross-checking order timelines, delivery proofs, and refund policy clauses across disconnected tools.",
      },
      {
        id: "02",
        title: "Distrust of black-box AI",
        description:
          "Without explicit reasoning, citations, or confidence scores, specialists hesitated to trust automated refund recommendations.",
      },
      {
        id: "03",
        title: "Noisy escalation queues",
        description:
          "Routine claims clogged Lead Escalations (Vikram Rao), leaving high-value (>₹5,000) or low-confidence cases buried without override visibility.",
      },
      {
        id: "04",
        title: "Hidden fraud & SLA signals",
        description:
          "Customer LTV, 30-day refund history, and expiring SLA timers were easy to miss during high-volume shifts.",
      },
    ],
    decisions: [
      {
        title: "3-Pane Triage Layout",
        description:
          "Ticket Queue, Conversation + AI Triage Brief, and Order Inspector stay visible together so eligibility checks happen in under 30 seconds.",
      },
      {
        title: "<65% Low-Confidence Gate",
        description:
          "When AI confidence drops below 65% (e.g., flagged 48%), Approve & Insert Draft is disabled and an amber banner routes to Lead Escalations or Request Proof.",
      },
      {
        title: "Inline Override Logging",
        description:
          "Clicking Override Decision opens an inline reason selector logged for QA before unlocking the Issue Refund action.",
      },
      {
        title: "Auto-Advance & Undo Toast",
        description:
          "Resolving a ticket queues the next SLA priority automatically while an Undo toast preserves safe recovery from accidental sends.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Problem & Personas",
        description:
          "Defined L1/L2 Agent Queue (Ananya Sharma) and Support Ops Lead (Vikram Rao) workflows, pain points, and target AHT/FCR metrics.",
      },
      {
        step: "02",
        title: "Workspace Architecture",
        description:
          "Consolidated order history, courier delivery proofs, LTV/refund risk signals, and policy citations into a unified 3-pane workspace.",
      },
      {
        step: "03",
        title: "Flows & Safety Gates",
        description:
          "Mapped the 5-step triage flow with explicit checkpoints for low AI confidence (<65%), AI latency skeletons, override logging, and empty queues.",
      },
      {
        step: "04",
        title: "Token System & WCAG AA",
        description:
          "Built semantic color and type tokens using Inter, JetBrains Mono, #4F46E5 brand indigo, and #7C3AED AI accent verified for AA contrast.",
      },
      {
        step: "05",
        title: "Interactive Prototype",
        description:
          "Assembled the working Figma Make triage workspace preview with Agent Queue / Lead Escalations switching, tone pills, and Undo toast flows.",
      },
    ],
    insight:
      "Trust in AI triage comes from transparent citations and safe guardrails — disabling one-click approval below 65% confidence makes agents faster, not slower, because they know when to verify.",
    outcomes: [
      "Target AHT reduced from 5.5m → <2.5m (simulated 2.1m in workspace preview)",
      "Unified 3-pane triage layout supporting Agent Queue (Ananya Sharma) and Lead Escalations (Vikram Rao)",
      "Human-in-the-loop guardrails for <65% confidence, inline QA override logging, AI latency skeletons, and Undo toast flows",
      "WCAG AA verified token system built with Inter, JetBrains Mono, #4F46E5 brand indigo, and #7C3AED AI accent",
    ],
    accentColor: "#4F46E5",
  },
  {
    slug: "aura-one",
    number: "02",
    year: "2026",
    visible: true,
    category: "Luxury D2C Hardware / Scrollytelling Storefront",
    subCategory: "Editorial UI · Interactive Configurator",
    title: "AURA One — Luxury D2C Headphone Configurator",
    tagline:
      "Single-page editorial hardware storefront and sticky state-driven configurator anchored at ₹29,990.",
    summary:
      "Single-page editorial hardware storefront and sticky state-driven configurator anchored at ₹29,990. Features Obsidian Matte (included), Brushed Titanium (+₹2,000), Warm Sand (+₹1,500), Memory Foam Leatherette (included), Breathable Alcantara (+₹2,500), optional 12-character debossed laser engraving (+₹1,000, A–Z/numbers/spaces), Acoustic Mode switching (ANC, Transparency, Studio Flat), and a slide-over bag drawer with AURA10 promo validation and zero-item recovery. Clearly framed as an interactive storefront preview (no live payment checkout).",
    disclaimer:
      "Interactive storefront preview — no live payment checkout. Bag state resets on reload.",
    problem:
      "Generic hardware PDPs scatter finishes, accessories, and pricing across separate tabs and reloads — eroding tactile confidence before checkout.",
    approach:
      "Single-page scrollytelling storefront with a sticky state-driven configurator, live debossed engraving preview, and slide-over bag drawer.",
    impact:
      "Real-time line-item pricing transparency from ₹29,990, interactive acoustic mode switching, and zero-item bag recovery across 1440px desktop & 390px mobile.",
    tags: ["Luxury D2C", "Configurator", "Scrollytelling", "Design System"],
    role: "Product & UX Designer",
    company: "Product Case Study · Aura Acoustics",
    tools: "Figma, Figma Make, React State Logic",
    status: "Interactive Preview",
    livePrototypeUrl:
      "https://www.figma.com/make/ht5NNf0M27h3WyyXIMtgbt/AURA-Headphone-Storefront?t=0Wwc0dGxPGTovZFr-20&fullscreen=1&preview-route=%2F%23overview",
    figmaFileUrl:
      "https://www.figma.com/design/goXo5qhK6vRU2r0Ph0Leyy/AURA-Headphone-Storefront?node-id=1-1957&t=7QYPyF924jct848x-1",
    coverImage: auraOneCover,
    coverAlt:
      "AURA One — Luxury D2C Headphone Configurator cover and executive brief showing the Obsidian Matte headphones",
    metrics: [
      {
        label: "Base Anchor",
        value: "₹29,990",
        detail: "Live deltas for finishes, cushions & engraving",
      },
      {
        label: "Personalization",
        value: "12-Char Engraving",
        detail: "Debossed preview (+₹1,000, A–Z / 0–9 / spaces)",
      },
      {
        label: "Responsive Grid",
        value: "1440px / 390px",
        detail: "Sticky desktop split · stacked mobile view",
      },
    ],
    designSystem: {
      colors: [
        { name: "Warm Alabaster", hex: "#F7F6F3", usage: "Primary canvas & global background" },
        { name: "Soft Stone", hex: "#ECEAE4", usage: "Highlight rows, preview frames & mode cards" },
        { name: "Obsidian", hex: "#1A1B19", usage: "Primary ink, headings, active pills & CTAs" },
        { name: "Charcoal Sage", hex: "#4A4D48", usage: "Body & metadata ink (WCAG AA 4.5:1+ verified)" },
      ],
      typography: "Bodoni Moda (Display & Section Serifs) · Commissioner (Eyebrows & Body) · Source Code Pro (Tabular Specs & Pricing)",
      notes: "Designed for responsive 1440px desktop (sticky 2-column configurator split, 3-column acoustic cards) and 390px mobile (single-row header, stacked visual stage, 44px touch targets).",
    },
    slides: [
      {
        label: "Page 01",
        title: "Brand Friction & Buyer Archetypes",
        caption:
          "Identifies luxury PDP drop-off drivers alongside The Minimalist Audiophile and The Bespoke Gifter archetypes and a directional market benchmark.",
        image: auraOneArchetypes,
        alt: "AURA One Brand Friction & Buyer Archetypes slide comparing Minimalist Audiophile and Bespoke Gifter profiles",
      },
      {
        label: "Page 02",
        title: "Configurator Logic & Edge Cases",
        caption:
          "Maps the 5-stage scrollytelling flow, transparent ₹29,990+ pricing rules, debossed yoke engraving craft, zero-item bag recovery, and responsive mobile stack.",
        image: auraOneLogic,
        alt: "AURA One Configurator Logic & Edge Cases slide showing state rules, engraving craft, and empty bag drawer",
      },
      {
        label: "Page 03",
        title: "Editorial Design System & Tokens",
        caption:
          "Documents Warm Alabaster, Soft Stone, Obsidian, and Charcoal Sage surfaces, Bodoni Moda / Commissioner / Source Code Pro type hierarchy, and interactive component states.",
        image: auraOneTokens,
        alt: "AURA One Editorial Design System & Tokens slide with palette, typography specimen, and configurator controls",
      },
    ],
    overview:
      "AURA One is a single-page editorial hardware storefront and sticky state-driven configurator anchored at ₹29,990. Rather than splitting finishes, cushions, engraving, and acoustics across separate product tabs, everything updates inside one continuous scrollytelling canvas with a slide-over bag drawer.",
    context:
      "High-ticket D2C audio buyers hesitate when finishes feel disconnected from pricing, personalization lacks a visual preview, and audio modes read like raw spec sheets. AURA One frames customization as calm editorial storytelling with no live payment checkout (interactive storefront preview only).",
    painPoints: [
      {
        id: "01",
        title: "Multi-page checkout fatigue",
        description:
          "Traditional PDPs scatter finishes, accessories, and pricing across tabs and reloads — breaking buying momentum on high-ticket hardware.",
      },
      {
        id: "02",
        title: "Blind personalization anxiety",
        description:
          "Typing custom engraving into a plain form field with no live visual preview causes fear of permanent ordering mistakes.",
      },
      {
        id: "03",
        title: "Acoustic spec overload",
        description:
          "Raw decibel curves and impedance numbers fail to translate how ANC, Transparency, or Studio Flat feel in daily listening.",
      },
      {
        id: "04",
        title: "Opaque add-on math",
        description:
          "Buried finish, cushion, and engraving upcharges erode trust before buyers ever open the bag.",
      },
    ],
    decisions: [
      {
        title: "Sticky State-Driven Pricing",
        description:
          "Real-time line-item deltas anchor at ₹29,990: Obsidian Matte (included), Brushed Titanium (+₹2,000), Warm Sand (+₹1,500), Memory Foam Leatherette (included), and Breathable Alcantara (+₹2,500).",
      },
      {
        title: "Live Debossed Laser Engraving",
        description:
          "Optional 12-character input (+₹1,000, sanitized A–Z/numbers/spaces) renders live recessed lettering onto the anodized yoke preview.",
      },
      {
        title: "Acoustic Mode Switching",
        description:
          "Interactive ANC, Transparency, and Studio Flat presets pair illustrative mode curves with persistent state carried into the bag summary.",
      },
      {
        title: "Slide-Over Bag & Promo Flow",
        description:
          "Retains the full build summary, quantity steppers, AURA10 promo validation, and a clear zero-item recovery state noting no live payment checkout.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Friction & Archetypes",
        description:
          "Mapped luxury hardware drop-off causes across The Minimalist Audiophile and The Bespoke Gifter buyer profiles and benchmarked leading storefronts.",
      },
      {
        step: "02",
        title: "Storefront Architecture",
        description:
          "Structured a continuous 5-step flow: Hero Entry → Sticky Split Configurator → Three Ways to Listen → The Essentials → Slide-Over Bag Drawer.",
      },
      {
        step: "03",
        title: "State & Edge-Case Rules",
        description:
          "Specified real-time pricing deltas, engraving overflow/character sanitization, AURA10 promo feedback, zero-item bag recovery, and reload reset framing.",
      },
      {
        step: "04",
        title: "Editorial Design System",
        description:
          "Crafted the Warm Alabaster / Soft Stone / Obsidian / Charcoal Sage palette and Bodoni Moda / Commissioner / Source Code Pro typographic scale.",
      },
      {
        step: "05",
        title: "Responsive Prototype",
        description:
          "Built the interactive storefront preview across 1440px desktop and 390px mobile viewports with React state logic in Figma Make.",
      },
    ],
    insight:
      "When high-ticket customization happens inside one calm, tactile canvas — with every rupee delta and engraved character visible immediately — buyers move from browsing to bag without second-guessing.",
    outcomes: [
      "Single-page scrollytelling storefront with sticky configurator anchored at ₹29,990",
      "Real-time finish & cushion matrix (Obsidian Matte, Brushed Titanium +₹2,000, Warm Sand +₹1,500, Memory Foam Leatherette, Breathable Alcantara +₹2,500)",
      "Optional 12-character debossed laser engraving preview (+₹1,000, A–Z/numbers/spaces) and ANC / Transparency / Studio Flat acoustic switching",
      "Slide-over bag drawer with AURA10 promo validation, zero-item recovery, and explicit interactive preview disclaimer (no live checkout)",
      "Responsive editorial design system (1440px desktop & 390px mobile) verified for AA+ ink contrast",
    ],
    accentColor: "#B8B0A0",
  },
  // ── Archived / hidden legacy projects (retained in repo, excluded from live showcase) ──
  {
    slug: "enterprise-operations-dashboard",
    number: "01",
    year: "2024",
    visible: false,
    archivedReason: "Out-of-scope / missing live prototype and Figma link",
    category: "Enterprise · B2B",
    subCategory: "Dashboard · Design System",
    title: "Enterprise Operations Dashboard",
    tagline: "Simplifying high-volume review tasks through modular structure and clear hierarchy.",
    problem: "Dense, unstructured data with no visual hierarchy — critical info missed during high-volume reviews.",
    approach: "Heuristic audit → modular card redesign → component library → micro-interaction layer.",
    impact: "Faster task scanning, consistent UI, reduced engineering handoff friction.",
    tags: ["Dashboard", "Design System", "Enterprise", "B2B"],
    role: "UX Designer",
    company: "Embitel Technologies",
    tools: "Figma · FigJam · Jira",
    status: "Shipped",
    overview: "Designed a modular enterprise operations dashboard that simplifies high-volume review tasks. Focused on information architecture, visual hierarchy, and a reusable Figma component library.",
    context: "The dashboard was used daily by operations teams to review large volumes of structured data. Inconsistent patterns across modules made efficient scanning difficult.",
    painPoints: [
      { id: "01", title: "No visual hierarchy", description: "All data rows had equal visual weight — nothing surfaced priority or status at a glance." },
      { id: "02", title: "Inconsistent patterns", description: "Different modules used different layouts, spacing, and interaction patterns without a shared system." },
      { id: "03", title: "Poor information grouping", description: "Related data points were scattered across rows rather than logically grouped, increasing scan time." },
      { id: "04", title: "Weak feedback states", description: "Actions like save, submit, and error had inconsistent or missing feedback, leaving users uncertain." },
    ],
    decisions: [
      { title: "Modular card layout", description: "Cards create bounded visual units — each item becomes an object rather than a row in a sea of rows, improving scanability." },
      { title: "Structured component library", description: "Building reusable Figma components early prevented inconsistency and reduced engineering handoff time." },
      { title: "Hierarchy within cards", description: "A clear typographic hierarchy inside each card helped users extract information faster." },
      { title: "Consistent micro-interactions", description: "Clear feedback on all interactions reduced uncertainty about whether actions had completed." },
    ],
    process: [
      { step: "01", title: "Audit", description: "Heuristic evaluation of the existing interface — identified inconsistencies and usability gaps across modules." },
      { step: "02", title: "Define", description: "Mapped user tasks and identified the most common high-volume review workflows to prioritise." },
      { step: "03", title: "Wireframe", description: "Low-fidelity wireframes for new card layout and information grouping, reviewed with the team." },
      { step: "04", title: "Component", description: "Structured Figma component library — cards, tables, filters, status badges, feedback states." },
      { step: "05", title: "Prototype", description: "Interactive prototypes for key flows, shared with engineering for feasibility review." },
      { step: "06", title: "Handoff", description: "Annotated specs and component documentation for pixel-accurate implementation." },
    ],
    insight: "The structural changes had more impact than any visual refinement — grouping and hierarchy improved scanning even without formal testing metrics.",
    outcomes: [
      "Modular card layout with consistent hierarchy across all data types",
      "Reusable Figma component library — improved consistency and reduced handoff time",
      "Consistent micro-interactions for all action states (hover, load, success, error)",
      "Better information grouping reduced cognitive load during high-volume reviews",
    ],
    accentColor: "#C8FF57",
  },
  {
    slug: "customer-engagement-platform",
    number: "02",
    year: "2024",
    visible: false,
    archivedReason: "Out-of-scope / missing live prototype and Figma link",
    category: "E-commerce · Loyalty",
    subCategory: "Platform · Multi-store",
    title: "Customer Engagement Platform",
    tagline: "Reducing steps in loyalty enrollment and building scalable UI patterns across store modules.",
    problem: "Loyalty enrollment had too many steps — causing drop-offs and inconsistent UI across store modules.",
    approach: "Workflow audit → enrollment simplification → scalable pattern library → feedback improvements.",
    impact: "Reduced drop-off through leaner flow; consistent UI scaled across multiple store configs.",
    tags: ["E-commerce", "Loyalty", "Platform", "Flows"],
    role: "UI/UX Designer",
    company: "Embitel Technologies",
    tools: "Figma · FigJam · Jira",
    status: "Shipped",
    overview: "Redesigned loyalty enrollment and account management flows for a multi-store loyalty platform. Focused on reducing steps, improving completion, and building scalable UI patterns.",
    context: "The platform served multiple retail clients with shared UI but per-store configuration. Enrollment had accumulated steps as features were added without revisiting the overall journey.",
    painPoints: [
      { id: "01", title: "Excess enrollment steps", description: "The enrollment flow asked for too much information upfront, increasing drop-off before completion." },
      { id: "02", title: "Inconsistent UI patterns", description: "Cards, forms, and badges used different spacing and interaction patterns across modules." },
      { id: "03", title: "Unclear content hierarchy", description: "Related information was not grouped clearly, making forms and account sections hard to scan." },
      { id: "04", title: "Missing feedback states", description: "Form submissions lacked success and error states, causing users to repeat actions unnecessarily." },
    ],
    decisions: [
      { title: "Reduced enrollment steps", description: "Deferred non-critical fields to post-registration, reducing the upfront ask and improving completion." },
      { title: "Scalable UI pattern library", description: "Reusable cards, forms, and badge components kept patterns consistent as the platform scaled." },
      { title: "Improved content hierarchy", description: "Consistent grouping and typographic hierarchy reduced parse time per section." },
      { title: "Explicit feedback on actions", description: "Added success, error, and loading states to all form interactions." },
    ],
    process: [
      { step: "01", title: "Audit", description: "Mapped existing enrollment and account flows, identified drop-off points and pattern inconsistencies." },
      { step: "02", title: "Research", description: "User interviews and survey analysis to identify the most common points of confusion." },
      { step: "03", title: "IA", description: "Simplified enrollment journey — removed deferred steps, reordered remaining steps logically." },
      { step: "04", title: "Patterns", description: "Built scalable UI components (cards, forms, badges) for use across multiple store modules." },
      { step: "05", title: "Prototype", description: "Prototyped key flows, reviewed with frontend and QA teams for feasibility and edge cases." },
      { step: "06", title: "Iterate", description: "Iterated based on team feedback and internal review before final handoff." },
    ],
    insight: "The enrollment drop-off was not a UI problem — it was about asking too much too early. Restructuring the information architecture had more impact than any visual change.",
    outcomes: [
      "Reduced steps in loyalty enrollment by deferring non-critical fields",
      "Scalable UI pattern library used across multiple store module configurations",
      "Consistent feedback states across all form interactions",
      "Improved content grouping and hierarchy across account management views",
    ],
    accentColor: "#FF9F57",
  },
  {
    slug: "ai-powered-support-assistant",
    number: "03",
    year: "2025",
    visible: false,
    archivedReason: "Out-of-scope / missing live prototype and Figma link",
    category: "AI · Conversational UI",
    subCategory: "Chat Interface · Support",
    title: "AI-Powered Support Assistant",
    tagline: "Designing a conversational UI that guides users to resolution and hands off cleanly when needed.",
    problem: "Support assistant lacked message type clarity and clean handoff — causing friction and confusion.",
    approach: "Flow mapping → message type system → quick reply patterns → explicit handoff design.",
    impact: "Structured conversation states, reduced free-text friction, clean AI-to-human escalation.",
    tags: ["AI", "Conversational UI", "Support", "Chat"],
    role: "UX Designer",
    company: "Embitel Technologies",
    tools: "Figma · FigJam",
    status: "Shipped (v1)",
    overview: "Designed the conversational interface for an AI-driven support assistant — covering message type architecture, quick reply patterns, guided workflows, and the AI-to-human handoff interaction.",
    context: "The product team was building an AI-first support layer to handle common queries before escalation. The challenge was designing an interface that clearly communicated what the assistant could and could not do.",
    painPoints: [
      { id: "01", title: "No message type clarity", description: "All messages looked identical — questions, confirmations, errors, guidance — making conversations hard to scan." },
      { id: "02", title: "Weak guided workflows", description: "Multi-step resolution paths required free-text input rather than guided options, increasing friction." },
      { id: "03", title: "Poor readability", description: "Dense message blocks with no breathing room made it hard to follow the conversation thread." },
      { id: "04", title: "Unstructured handoff", description: "When AI escalated to human, there was no clear signal to the user or context summary for the agent." },
    ],
    decisions: [
      { title: "Structured message types", description: "Distinct visual treatments for AI response, system message, user input, error, and confirmation." },
      { title: "Quick reply for guided flows", description: "Quick reply options replaced open-ended text for common paths, reducing friction." },
      { title: "Readability-first layout", description: "Generous spacing, clear sender labelling, and timestamps improved legibility in longer threads." },
      { title: "Explicit handoff state", description: "A clear handoff state with context summary made escalation feel intentional and transparent." },
    ],
    process: [
      { step: "01", title: "Flows", description: "Mapped common support intents and designed conversation flow diagrams for each resolution path." },
      { step: "02", title: "Types", description: "Defined message type system — AI response, error, confirmation, system message, quick reply." },
      { step: "03", title: "Wireframe", description: "Low-fidelity wireframes for conversation layout, quick reply patterns, and handoff state." },
      { step: "04", title: "Design", description: "High-fidelity UI covering full conversation states — empty, loading, error, and handoff." },
      { step: "05", title: "Align", description: "Worked with engineering to align on interaction logic — AI response timing and fallback states." },
      { step: "06", title: "Iterate", description: "Iterated on quick reply placement, handoff copy, and error handling based on team review." },
    ],
    insight: "Adding quick reply buttons for common paths eliminated the moments where users felt stuck — the most impactful change was structural, not visual.",
    outcomes: [
      "Message type system covering all conversation states — AI, user, system, error, confirmation",
      "Quick reply and guided workflow patterns reducing free-text friction on common paths",
      "Clear handoff interaction with context summary for receiving agents",
      "Readability improvements across message layout, spacing, and sender labelling",
      "Interaction logic aligned with engineering before build — reduced post-handoff defects",
    ],
    accentColor: "#57D4FF",
  },
];

/** Projects displayed on the live portfolio showcase. */
export const visibleProjects: Project[] = projects.filter((p) => p.visible);

/** Archived/hidden projects retained for reference only. */
export const archivedProjects: Project[] = projects.filter((p) => !p.visible);
