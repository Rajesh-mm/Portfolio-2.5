"use client";
import { useRef, useState, useCallback, useLayoutEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { visibleProjects, type Project } from "@/data/projects";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DUR = 0.42;

export default function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState(false);
  const [moved] = useState(false);

  const onUp = useCallback(() => setDrag(false), []);

  useLayoutEffect(() => {
    if (!sectionRef.current || !clipRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const getDistance = () => {
        if (!trackRef.current || !clipRef.current) return 0;
        return Math.max(0, trackRef.current.scrollWidth - clipRef.current.clientWidth);
      };

      if (getDistance() <= 0) return;

      gsap.to(trackRef.current, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getDistance()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-label="Selected work"
      style={{ background: "var(--bg)", transition: "background var(--dur-theme) ease" }}
    >
      <div className="work-sticky">
        <div className="container">
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1rem",
              marginBottom: "clamp(2.5rem,5vw,4rem)",
            }}
          >
            <div>
              <p
                className="label"
                style={{
                  color: "var(--accent)",
                  marginBottom: "0.75rem",
                  transition: "color var(--dur-theme) ease",
                }}
              >
                Selected work
              </p>
              <h2 className="display-lg" style={{ color: "var(--fg)" }}>
                Case studies
              </h2>
            </div>
            <p className="label-sm" style={{ color: "var(--fg-subtle)" }}>
              {visibleProjects.length} focused UX &amp; product studies
            </p>
          </div>
        </div>

        <div className="container">
          <div
            ref={clipRef}
            className="h-scroll"
            role="list"
            aria-label="Project cards"
            onPointerLeave={onUp}
            style={{
              overflowX: "auto",
              overflowY: "hidden",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              scrollSnapType: "x proximity",
              paddingBlock: "16px",
              cursor: drag ? "grabbing" : "grab",
              userSelect: "none",
            }}
          >
            <div
              ref={trackRef}
              style={{
                display: "flex",
                gap: "1.25rem",
                width: "max-content",
                alignItems: "stretch",
                paddingRight: "0px",
              }}
            >
              {visibleProjects.map((p, i) => (
                <Card key={p.slug} project={p} index={i} moved={moved} />
              ))}
              {/* End tile */}
              <motion.div
                role="listitem"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.35, ease: EASE }}
                style={{
                  flexShrink: 0,
                  width: "clamp(240px,20vw,320px)",
                  minHeight: "clamp(540px,50vw,600px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "1.25rem",
                  border: "1px dashed var(--border-h)",
                  transition: "border-color var(--dur-theme) ease",
                  scrollSnapAlign: "center",
                }}
              >
                <Link
                  href="/work"
                  data-hover
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "1rem",
                  }}
                >
                  <div
                    className="all-arr"
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background: "var(--accent-dim)",
                      border: "1px solid var(--accent-b)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1rem",
                      color: "var(--accent)",
                      transition: `transform ${DUR}s ${EASE.join(",")},background var(--dur-mid) ease`,
                    }}
                  >
                    →
                  </div>
                  <span className="label-sm" style={{ color: "var(--fg-subtle)" }}>
                    View all work
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      <style>{`.all-arr:hover{transform:scale(1.1)}`}</style>
    </section>
  );
}

function Card({ project: p, index, moved }: { project: Project; index: number; moved: boolean }) {
  const [hov, setHov] = useState(false);
  return (
    /* Layout layer: owns dimensions + isolation. Never transformed. */
    <article
      role="listitem"
      style={{
        flexShrink: 0,
        width: "clamp(320px,36vw,520px)",
        minHeight: "clamp(540px,50vw,600px)",
        scrollSnapAlign: "center",
        isolation: "isolate",
        position: "relative",
      }}
    >
      {/* Entrance layer: whileInView only — separate from hover */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
        style={{ height: "100%" }}
      >
        <Link
          href={`/case-studies/${p.slug}`}
          data-hover
          tabIndex={0}
          aria-label={`${p.title} — ${p.category}`}
          onClick={(e) => {
            if (moved) e.preventDefault();
          }}
          onMouseEnter={() => setHov(true)}
          onMouseLeave={() => setHov(false)}
          style={{ display: "block", height: "100%" }}
        >
          {/* Transform layer: scale only, box-shadow outside clip */}
          <motion.div
            animate={{ scale: hov ? 1.006 : 1 }}
            transition={{ duration: DUR, ease: EASE }}
            style={{
              height: "100%",
              borderRadius: "1.25rem",
              willChange: "transform",
              boxShadow: hov
                ? "0 6px 24px rgba(0,0,0,0.09),0 2px 6px rgba(0,0,0,0.05)"
                : "0 1px 3px rgba(0,0,0,0.04)",
              transition: `box-shadow ${DUR}s ease`,
            }}
          >
            {/* Visual chrome: border + radius + overflow clip */}
            <div
              style={{
                height: "100%",
                borderRadius: "1.25rem",
                overflow: "hidden",
                border: "1px solid",
                borderColor: hov ? "var(--border-h)" : "var(--border)",
                background: hov ? "var(--bg-card-h)" : "var(--bg-card)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "clamp(1.25rem,2.2vw,1.75rem)",
                gap: "1.1rem",
                position: "relative",
                transition: `background ${DUR}s ease,border-color ${DUR}s ease`,
              }}
            >
              {/* Accent glow — clipped by overflow:hidden */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: "220px",
                  height: "220px",
                  pointerEvents: "none",
                  background: `radial-gradient(circle,${p.accentColor}20 0%,transparent 70%)`,
                  transform: "translate(35%,-35%)",
                  opacity: hov ? 1 : 0.5,
                  transition: `opacity ${DUR}s ease`,
                }}
              />

              {/* Top meta + cover image */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.68rem",
                        fontWeight: 500,
                        color: "var(--fg-subtle)",
                        letterSpacing: "0.1em",
                      }}
                    >
                      {p.number}
                    </span>
                    <span className="label-sm" style={{ color: "var(--fg-ghost)" }}>
                      {p.year}
                    </span>
                  </div>
                  <span
                    style={{
                      padding: "0.22rem 0.7rem",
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
                    {p.tags[0]}
                  </span>
                </div>

                {p.coverImage && (
                  <div
                    style={{
                      position: "relative",
                      width: "100%",
                      aspectRatio: "16 / 9",
                      borderRadius: "0.75rem",
                      overflow: "hidden",
                      border: "1px solid var(--border)",
                      background: "var(--bg-alt)",
                    }}
                  >
                    <Image
                      src={p.coverImage}
                      alt={p.coverAlt ?? p.title}
                      fill
                      sizes="(max-width: 768px) 90vw, 520px"
                      style={{
                        objectFit: "cover",
                        objectPosition: "top center",
                        transform: hov ? "scale(1.02)" : "scale(1)",
                        transition: `transform ${DUR}s ${EASE.join(",")}`,
                      }}
                    />
                  </div>
                )}

                <div>
                  <p className="label-sm" style={{ color: "var(--fg-subtle)", marginBottom: "0.4rem" }}>
                    {p.category}
                  </p>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.2rem,1.9vw,1.5rem)",
                      fontWeight: 700,
                      color: "var(--fg)",
                      lineHeight: 1.2,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {p.title}
                  </h3>
                </div>
              </div>

              {/* Impact + footer */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "var(--text-sm)",
                    color: "var(--fg-muted)",
                    lineHeight: 1.6,
                  }}
                >
                  {p.tagline}
                </p>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    paddingTop: "0.9rem",
                    borderTop: "1px solid var(--border)",
                    transition: "border-color var(--dur-theme) ease",
                  }}
                >
                  <span className="label-sm" style={{ color: "var(--fg-subtle)" }}>
                    {p.role} · {p.status}
                  </span>
                  <motion.span
                    animate={{ x: hov ? 4 : 0, color: hov ? "var(--accent)" : "var(--fg-ghost)" }}
                    transition={{ duration: 0.22, ease: EASE }}
                    style={{ fontSize: "0.95rem" }}
                    aria-hidden="true"
                  >
                    →
                  </motion.span>
                </div>
              </div>
            </div>
          </motion.div>
        </Link>
      </motion.div>
    </article>
  );
}
