import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import WorkCard from "@/components/WorkCard";
import { getCategories, getWorks } from "@/lib/works";

export default async function WorksPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const [categories, allWorks] = await Promise.all([
    getCategories(),
    getWorks(),
  ]);
  const active =
    category && categories.some((c) => c.id === category) ? category : null;
  const works = active
    ? allWorks.filter((w) => w.category === active)
    : allWorks;
  const categoryName = (id: string) =>
    categories.find((c) => c.id === id)?.name ?? id;

  const chip = (id: string | null, label: string) => {
    const isActive = active === id;
    return (
      <Link
        key={id ?? "all"}
        href={id ? `/works?category=${id}` : "/works"}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          whiteSpace: "nowrap",
          fontFamily: "var(--font-sans), sans-serif",
          fontSize: 12.5,
          color: isActive ? "var(--bg-page)" : "var(--ink-soft)",
          background: isActive ? "var(--navy)" : "var(--bg-surface)",
          border: `1px solid ${isActive ? "var(--navy)" : "var(--line)"}`,
          borderRadius: 999,
          padding: "6px 12px",
          cursor: "pointer",
          textDecoration: "none",
          fontWeight: 600,
        }}
      >
        {label}
      </Link>
    );
  };

  return (
    <main id="main" style={{ maxWidth: 1320, margin: "0 auto", padding: "48px 24px 0" }}>
      <SectionHeading
        level="h1"
        eyebrow="PORTFOLIO"
        title="All works"
        action={
          <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: 12, color: "var(--ink-faint)" }}>
            {works.length} SHEET{works.length === 1 ? "" : "S"}
          </span>
        }
      />

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
        {chip(null, "All")}
        {categories.map((c) => (
          <span key={c.id}>{chip(c.id, c.name)}</span>
        ))}
      </div>

      {works.length === 0 ? (
        <p
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: 13,
            color: "var(--ink-faint)",
            padding: "40px 0",
          }}
        >
          {active
            ? "NO WORKS IN THIS CATEGORY YET."
            : "WORKS WILL APPEAR HERE SOON — CHECK BACK SHORTLY."}
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
          }}
          className="works-grid"
        >
          {works.map((w) => (
            <WorkCard key={w.slug} work={w} categoryName={categoryName(w.category)} />
          ))}
        </div>
      )}
    </main>
  );
}
