"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { visibleProjects } from "@/data/projects";
import Footer from "@/components/Footer";

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function WorkPage() {
  const [hov, setHov] = useState<string | null>(null);

  return (
    <>
      <section
        aria-labelledby="work-h"
        style={{
          background: "var(--bg)",
          padding: "calc(64px + clamp(3rem,6vw,5rem)) var(--page-x) clamp(3rem,6vw,5rem)",
          transition: "background var(--dur-theme) ease",
        }}
      >
        <div className="container">
          <motion.p
            className="label"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ color: "var(--fg-subtle)", marginBottom: "1.25rem" }}
          >
            All work · {visibleProjects.length} case studies
          </motion.p>
          <motion.h1
            id="work-h"
            className="display-xl"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: EXPO }}
            style={{ color: "var(--fg)", maxWidth: "900px" }}
          >
            Selected
            <br />
            <em style={{ fontStyle: "italic", color: "var(--accent)", transition: "color var(--dur-theme) ease" }}>
              case studies.
            </em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            style={{
              marginTop: "2rem",
              maxWidth: "560px",
              fontFamily: "var(--font-body)",
              fontSize: "var(--text-body)",
              lineHeight: 1.7,
              color: "var(--fg-muted)",
            }}
          >
            Focused UX &amp; Product Design case studies spanning B2B SaaS AI support triage and luxury D2C hardware configurators — complete with live prototypes and Figma source files.
          </motion.p>
        </div>
      </section>

      <div className="divider" />

      <section
        aria-label="Project list"
        style={{ background: "var(--bg)", padding: "0 var(--page-x)", transition: "background var(--dur-theme) ease" }}
      >
        <div className="container">
          {visibleProjects.map((p, i) => (
            <motion.article
              key={p.slug}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.08 }}
              onMouseEnter={() => setHov(p.slug)}
              onMouseLeave={() => setHov(null)}
              style={{
                display: "grid",
                gap: "clamp(1.5rem,3.5vw,3rem)",
                padding: "clamp(2rem,4vw,3.5rem) 0",
                borderBottom: "1px solid var(--border)",
                transition: `opacity var(--dur-mid) ease, border-color var(--dur-theme) ease`,
                opacity: hov && hov !== p.slug ? 0.45 : 1,
                alignItems: "start",
              }}
              className="w-row"
            >
              {/* Cover preview */}
              <Link
                href={`/case-studies/${p.slug}`}
                data-hover
                aria-label={`Open ${p.title} case study`}
                style={{
                  display: "block",
                  position: "relative",
                  aspectRatio: "16 / 10",
                  borderRadius: "1rem",
                  overflow: "hidden",
                  border: "1px solid var(--border)",
                  background: "var(--bg-alt)",
                }}
              >
                {p.coverImage && (
                  <Image
                    src={p.coverImage}
                    alt={p.coverAlt ?? p.title}
                    fill
                    sizes="(max-width: 900px) 100vw, 480px"
                    style={{
                      objectFit: "cover",
                      objectPosition: "top center",
                      transform: hov === p.slug ? "scale(1.025)" : "scale(1)",
                      transition: "transform 0.45s cubic-bezier(0.22,1,0.36,1)",
                    }}
                  />
                )}
              </Link>

              {/* Details + links */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      gap: "0.6rem",
                      marginBottom: "0.75rem",
                    }}
                  >
                    <span className="label-sm" style={{ color: "var(--fg-ghost)" }}>
                      {p.number}
                    </span>
                    <span
                      style={{
                        padding: "0.2rem 0.65rem",
                        borderRadius: "100px",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.56rem",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "var(--fg)",
                        background: `${p.accentColor}24`,
                        border: `1px solid ${p.accentColor}48`,
                      }}
                    >
                      {p.year}
                    </span>
                    <span className="label-sm" style={{ color: "var(--fg-subtle)" }}>
                      {p.category}
                    </span>
                  </div>

                  <Link href={`/case-studies/${p.slug}`} data-hover>
                    <h2
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.45rem,2.6vw,2.2rem)",
                        fontWeight: 700,
                        color: "var(--fg)",
                        lineHeight: 1.15,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {p.title}
                    </h2>
                  </Link>

                  <p className="label-sm" style={{ color: "var(--fg-subtle)", marginTop: "0.6rem" }}>
                    Role: {p.role} · Tools: {p.tools}
                  </p>

                  <p
                    style={{
                      marginTop: "0.9rem",
                      fontFamily: "var(--font-body)",
                      fontSize: "var(--text-sm)",
                      color: "var(--fg-muted)",
                      lineHeight: 1.65,
                    }}
                  >
                    {p.summary ?? p.tagline}
                  </p>
                </div>

                <div style={{ display: "grid", gap: "0.55rem" }} className="pai-g">
                  {([
                    ["Problem", p.problem],
                    ["Approach", p.approach],
                    ["Impact", p.impact],
                  ] as const).map(([l, v]) => (
                    <div key={l} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.55rem",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: "var(--accent)",
                          minWidth: "64px",
                          paddingTop: "3px",
                          flexShrink: 0,
                        }}
                      >
                        {l}
                      </span>
                      <p
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "var(--text-sm)",
                          color: "var(--fg-muted)",
                          lineHeight: 1.55,
                        }}
                      >
                        {v}
                      </p>
                    </div>
                  ))}
                </div>

                {p.disclaimer && (
                  <p
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.62rem",
                      color: "var(--fg-subtle)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    Note: {p.disclaimer}
                  </p>
                )}

                {/* Action buttons (kept outside Link for valid HTML) */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.25rem" }}>
                  <Link href={`/case-studies/${p.slug}`} data-hover className="btn-primary" style={{ padding: "0.65rem 1.25rem", fontSize: "0.82rem" }}>
                    Read case study <span aria-hidden="true">→</span>
                  </Link>
                  {p.livePrototypeUrl && (
                    <a
                      href={p.livePrototypeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-hover
                      className="btn-ghost"
                      style={{ padding: "0.6rem 1.1rem", fontSize: "0.8rem" }}
                    >
                      Live Prototype <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {p.figmaFileUrl && (
                    <a
                      href={p.figmaFileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-hover
                      className="btn-ghost"
                      style={{ padding: "0.6rem 1.1rem", fontSize: "0.8rem" }}
                    >
                      Figma File <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <Footer />

      <style>{`
        @media(min-width:900px){
          .w-row{grid-template-columns:minmax(320px,42%) 1fr!important}
        }
      `}</style>
    </>
  );
}
