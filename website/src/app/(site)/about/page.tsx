import type { Metadata } from "next";
import { MapPin, Mail, GraduationCap, Wrench } from "lucide-react";
import Badge from "@/components/Badge";
import { PrimaryBtn } from "@/components/buttons";
import { getSiteSettings } from "@/lib/works";

export const metadata: Metadata = {
  title: "About · BD_RevitEngineer",
  description:
    "About the civil engineering student behind BD_RevitEngineer — education, skills and drafting approach.",
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const about = settings?.about ?? "";
  const skills = settings?.skills ?? [];
  const education = settings?.education ?? [];
  const location = settings?.location ?? "";
  const email = settings?.email ?? "";
  const socials = settings?.socials ?? [];

  return (
    <main id="main" style={{ maxWidth: 1320, margin: "0 auto", padding: "48px 24px 0" }}>
      <div
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--line)",
          borderRadius: 12,
          padding: "22px 26px 20px",
          borderTop: "3px solid var(--navy)",
          marginBottom: 28,
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: 11.5,
            letterSpacing: "0.12em",
            color: "var(--brass-deep)",
            textTransform: "uppercase",
            marginBottom: 10,
          }}
        >
          ABOUT — DRAFTED BY BD_RE · SHEET 002 — PROFILE
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
          <Badge tone="brass">Civil Engineering</Badge>
          <Badge tone="navy">BIM Modeling</Badge>
          <Badge tone="success">Open to work</Badge>
        </div>
        <h1
          style={{
            fontFamily: "var(--font-headings), sans-serif",
            fontSize: 30,
            fontWeight: 700,
            color: "var(--ink)",
            letterSpacing: "-0.01em",
            margin: 0,
          }}
        >
          BD_RevitEngineer
        </h1>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "var(--font-mono), monospace",
            fontSize: 11,
            color: "var(--ink-faint)",
            marginTop: 10,
            flexWrap: "wrap",
            gap: 6,
          }}
        >
          <span>PROFESSION: CIVIL ENGINEER (STUDENT)</span>
          <span>{location ? `LOCATION: ${location.toUpperCase()}` : "LOCATION: NTS"}</span>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.6fr 1fr",
          gap: 28,
          alignItems: "start",
        }}
        className="work-detail-grid"
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <section>
            <div
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 11.5,
                letterSpacing: "0.12em",
                color: "var(--brass-deep)",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              BIO
            </div>
            <p
              style={{
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 14.5,
                lineHeight: 1.75,
                color: "var(--ink-soft)",
                margin: 0,
                whiteSpace: "pre-line",
              }}
            >
              {about}
            </p>
          </section>

          <section>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "var(--font-mono), monospace",
                fontSize: 11.5,
                letterSpacing: "0.12em",
                color: "var(--brass-deep)",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              <GraduationCap size={15} /> EDUCATION
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {education.length === 0 && (
                <p style={{ fontFamily: "var(--font-mono), monospace", fontSize: 13, color: "var(--ink-faint)", margin: 0 }}>
                  NO EDUCATION ENTRIES YET.
                </p>
              )}
              {education.map((e, i) => (
                <div
                  key={i}
                  style={{
                    background: "var(--bg-surface)",
                    border: "1px solid var(--line)",
                    borderRadius: 10,
                    padding: "14px 18px",
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 16,
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: "var(--font-sans), sans-serif", fontSize: 14, fontWeight: 600, color: "var(--ink)" }}>
                      {e.school}
                    </div>
                    <div style={{ fontFamily: "var(--font-sans), sans-serif", fontSize: 12.5, color: "var(--ink-soft)", marginTop: 2 }}>
                      {e.degree}
                    </div>
                  </div>
                  {e.period && (
                    <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11.5, color: "var(--brass-deep)", alignSelf: "center" }}>
                      {e.period}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <aside
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--line)",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontFamily: "var(--font-mono), monospace",
                fontSize: 11,
                letterSpacing: "0.1em",
                color: "var(--brass)",
                textTransform: "uppercase",
                padding: "14px 18px",
                background: "var(--bg-surface-alt)",
                borderBottom: "1px solid var(--line)",
              }}
            >
              <Wrench size={14} /> SKILLS
            </div>
            <div style={{ padding: "16px 18px", display: "flex", flexWrap: "wrap", gap: 8 }}>
              {skills.length === 0 && (
                <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, color: "var(--ink-faint)" }}>
                  NO SKILLS ADDED YET.
                </span>
              )}
              {skills.map((s) => (
                <span
                  key={s}
                  style={{
                    fontFamily: "var(--font-sans), sans-serif",
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: "var(--ink-soft)",
                    background: "var(--bg-surface-alt)",
                    border: "1px solid var(--line)",
                    borderRadius: 999,
                    padding: "6px 12px",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </aside>

          <aside
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--line)",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono), monospace",
                fontSize: 11,
                letterSpacing: "0.1em",
                color: "var(--brass)",
                textTransform: "uppercase",
                padding: "14px 18px",
                background: "var(--bg-surface-alt)",
                borderBottom: "1px solid var(--line)",
              }}
            >
              DETAILS
            </div>
            <div style={{ padding: "8px 0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 18px", borderBottom: "1px dashed var(--line)" }}>
                <MapPin size={15} color="var(--navy)" />
                <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, color: "var(--ink-faint)", textTransform: "uppercase", minWidth: 70 }}>Location</div>
                <div style={{ fontFamily: "var(--font-sans), sans-serif", fontSize: 13, fontWeight: 600, color: "var(--ink)", marginLeft: "auto", textAlign: "right" }}>
                  {location || "—"}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 18px", borderBottom: "1px dashed var(--line)" }}>
                <Mail size={15} color="var(--navy)" />
                <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, color: "var(--ink-faint)", textTransform: "uppercase", minWidth: 70 }}>Email</div>
                <div style={{ fontFamily: "var(--font-sans), sans-serif", fontSize: 13, fontWeight: 600, color: "var(--ink)", marginLeft: "auto", textAlign: "right" }}>
                  {email || "—"}
                </div>
              </div>
            </div>
            <div style={{ padding: "16px 18px", borderTop: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: 8 }}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "var(--font-sans), sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "var(--ink)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    border: "1px solid var(--line)",
                    borderRadius: 8,
                    padding: "10px 14px",
                  }}
                >
                  {s.label}
                  <span style={{ color: "var(--brass-deep)" }} aria-hidden="true">↗</span>
                </a>
              ))}
              <PrimaryBtn href="/contact">
                Start a project
              </PrimaryBtn>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
