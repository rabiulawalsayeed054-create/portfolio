import type { Metadata } from "next";
import { MapPin, Mail, Clock } from "lucide-react";
import Badge from "@/components/Badge";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { getSiteSettings } from "@/lib/works";

export const metadata: Metadata = {
  title: "Contact · BD_RevitEngineer",
  description:
    "Get in touch with BD_RevitEngineer for internships, freelance drafting, BIM collaboration and project inquiries.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const email = settings?.email ?? "";
  const location = settings?.location ?? "";
  const socials = settings?.socials ?? [];
  const responseTime = settings?.responseTime?.trim() || "Within 2 days";

  return (
    <main id="main" style={{ maxWidth: 1320, margin: "0 auto", padding: "48px 24px 0" }}>
      <SectionHeading
        level="h1"
        eyebrow="CONTACT"
        title="Let&apos;s build something"
        action={
          <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, color: "var(--ink-faint)" }}>
            SHEET 003 — CORRESPONDENCE
          </span>
        }
      />

      <div
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--line)",
          borderRadius: 12,
          padding: "20px 26px 18px",
          borderTop: "3px solid var(--navy)",
          marginBottom: 28,
        }}
      >
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
          <Badge tone="brass">Available for work</Badge>
          <Badge tone="success">Replies within 2 days</Badge>
        </div>
        <p
          style={{
            fontFamily: "var(--font-sans), sans-serif",
            fontSize: 14.5,
            color: "var(--ink-soft)",
            lineHeight: 1.7,
            margin: 0,
            maxWidth: 640,
          }}
        >
          Open to internships, freelance drafting, structural and BIM collaboration. Send a
          message and I will get back to you — usually within two days.
        </p>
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
        <section
          style={{
            background: "var(--bg-surface)",
            border: "1px solid var(--line)",
            borderRadius: 12,
            padding: "22px 26px",
          }}
        >
          <ContactForm email={email} />
        </section>

        <aside style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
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
              CONTACT DETAILS
            </div>
            <div style={{ padding: "8px 0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 18px", borderBottom: "1px dashed var(--line)" }}>
                <Mail size={15} color="var(--navy)" />
                <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, color: "var(--ink-faint)", textTransform: "uppercase", minWidth: 70 }}>Email</div>
                <a
                  href={`mailto:${email}`}
                  style={{ fontFamily: "var(--font-sans), sans-serif", fontSize: 13, fontWeight: 600, color: "var(--ink)", marginLeft: "auto", textAlign: "right" }}
                >
                  {email || "—"}
                </a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 18px", borderBottom: "1px dashed var(--line)" }}>
                <MapPin size={15} color="var(--navy)" />
                <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, color: "var(--ink-faint)", textTransform: "uppercase", minWidth: 70 }}>Location</div>
                <div style={{ fontFamily: "var(--font-sans), sans-serif", fontSize: 13, fontWeight: 600, color: "var(--ink)", marginLeft: "auto", textAlign: "right" }}>
                  {location || "—"}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 18px" }}>
                <Clock size={15} color="var(--navy)" />
                <div style={{ fontFamily: "var(--font-mono), monospace", fontSize: 11, color: "var(--ink-faint)", textTransform: "uppercase", minWidth: 70 }}>Response</div>
                <div style={{ fontFamily: "var(--font-sans), sans-serif", fontSize: 13, fontWeight: 600, color: "var(--ink)", marginLeft: "auto", textAlign: "right" }}>
                  {responseTime}
                </div>
              </div>
            </div>
          </div>

          {socials.length > 0 && (
            <div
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
                ELSEWHERE
              </div>
              <div style={{ padding: "16px 18px", display: "flex", flexDirection: "column", gap: 8 }}>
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
                    <span style={{ color: "var(--brass-deep)" }}>↗</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
