import Hero from "@/components/Hero";
import WorkCard from "@/components/WorkCard";
import SectionHeading from "@/components/SectionHeading";
import { PrimaryBtn } from "@/components/buttons";
import { getCategories, getWorks } from "@/lib/works";

export default async function Home() {
  const [categories, works] = await Promise.all([getCategories(), getWorks()]);
  const featured = works.filter((w) => w.featured).slice(0, 3);
  const categoryName = (id: string) =>
    categories.find((c) => c.id === id)?.name ?? id;

  return (
    <>
      <Hero />

      <main id="main" style={{ maxWidth: 1320, margin: "0 auto", padding: "48px 24px 0" }}>
        {featured.length > 0 && (
          <section style={{ marginBottom: 56 }}>
            <SectionHeading
              eyebrow="SELECTED WORKS"
              title="Featured drawings"
              action={
                <PrimaryBtn href="/works">
                  View all works
                </PrimaryBtn>
              }
            />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 20,
              }}
              className="works-grid"
            >
              {featured.map((w) => (
                <WorkCard key={w.slug} work={w} categoryName={categoryName(w.category)} />
              ))}
            </div>
          </section>
        )}

        <section style={{ marginBottom: 56 }}>
          <SectionHeading eyebrow="CAPABILITIES" title="What I draft" />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 16,
            }}
            className="cat-grid"
          >
            {categories.map((c) => (
              <div
                key={c.id}
                style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--line)",
                  borderRadius: 10,
                  padding: 18,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 8,
                    background: "var(--bg-surface-alt)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <c.icon size={16} color="var(--navy)" />
                </div>
                <span
                  style={{
                    fontFamily: "var(--font-sans), sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "var(--ink)",
                  }}
                >
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 48 }}>
          <div
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--line)",
              borderRadius: 14,
              padding: "36px 40px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 24,
              flexWrap: "wrap",
            }}
          >
            <div style={{ maxWidth: 560 }}>
              <div
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: 11.5,
                  letterSpacing: "0.12em",
                  color: "var(--brass-deep)",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                AVAILABLE FOR WORK
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-headings), sans-serif",
                  fontSize: 24,
                  fontWeight: 700,
                  color: "var(--ink)",
                  margin: 0,
                }}
              >
                Have a building to design, draft or model?
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-sans), sans-serif",
                  fontSize: 14,
                  color: "var(--ink-soft)",
                  lineHeight: 1.6,
                  margin: "10px 0 0",
                }}
              >
                Open to internships, freelance drafting and BIM collaboration. Tell me about your
                project and I will get back within two days.
              </p>
            </div>
            <PrimaryBtn href="/contact" size="lg">
              Start a project
            </PrimaryBtn>
          </div>
        </section>
      </main>
    </>
  );
}
