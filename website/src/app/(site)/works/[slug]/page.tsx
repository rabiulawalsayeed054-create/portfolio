import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, MapPin, Calendar, User, Package } from "lucide-react";
import Badge from "@/components/Badge";
import DrawingArt from "@/components/DrawingArt";
import ModelViewer from "@/components/ModelViewer";
import { getCategories, getWork, getWorks } from "@/lib/works";

export async function generateStaticParams() {
  const works = await getWorks();
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWork(slug);
  if (!work) return { title: "Work not found" };
  const description =
    work.description.trim().replace(/\s+/g, " ").slice(0, 155) ||
    work.title;
  return {
    title: work.title,
    description,
    openGraph: {
      title: work.title,
      description,
      type: "article",
      ...(work.coverImage ? { images: [work.coverImage] } : {}),
    },
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [work, categories] = await Promise.all([getWork(slug), getCategories()]);
  if (!work) notFound();

  const c = categories.find((cat) => cat.id === work.category);
  const specRows = [
    { icon: Package, label: "Software", value: work.specSheet?.software ?? "" },
    { icon: Calendar, label: "Year", value: work.year },
    { icon: User, label: "Role", value: work.specSheet?.role ?? "" },
    { icon: MapPin, label: "Location", value: work.specSheet?.location ?? "" },
  ].filter((row) => row.value.trim() !== "");

  return (
    <main id="main" style={{ maxWidth: 1320, margin: "0 auto", padding: "32px 24px 0" }}>
      <Link
        href="/works"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontFamily: "var(--font-mono), monospace",
          fontSize: 12,
          color: "var(--ink-soft)",
          textDecoration: "none",
          marginBottom: 20,
        }}
      >
        <ArrowLeft size={14} /> BACK TO WORKS
      </Link>

      <div
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--line)",
          borderRadius: 12,
          padding: "20px 24px 18px",
          borderTop: "3px solid var(--navy)",
          marginBottom: 28,
        }}
      >
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
          <Badge tone="brass">{c?.name ?? work.category}</Badge>
          {work.featured && <Badge tone="navy">Featured</Badge>}
          {work.modelFile && <Badge tone="success">3D Model</Badge>}
          {work.sourceFile && <Badge tone="success">Source available</Badge>}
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
          {work.title}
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
          <span>{c?.name.toUpperCase() ?? work.category.toUpperCase()}</span>
          <span>DRAWN BY BD_RE · {work.year || "NTS"} · SCALE: NTS</span>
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
          <div
            style={{
              position: "relative",
              aspectRatio: "4/3",
              border: "1px solid var(--line)",
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            {work.coverImage ? (
              <Image
                src={work.coverImage}
                alt={work.title}
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                style={{ objectFit: "cover" }}
              />
            ) : (
              <DrawingArt categoryId={work.category} />
            )}
          </div>

          {work.gallery.length > 0 && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: 16,
              }}
              className="work-detail-grid"
            >
              {work.gallery.map((src, i) => (
                <div
                  key={src}
                  style={{
                    position: "relative",
                    aspectRatio: "4/3",
                    border: "1px solid var(--line)",
                    borderRadius: 12,
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={src}
                    alt={`${work.title} view ${i + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              ))}
            </div>
          )}

          {work.modelFile && <ModelViewer modelUrl={work.modelFile} />}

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
              DESCRIPTION
            </div>
            {work.description.trim() ? (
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
                {work.description}
              </p>
            ) : (
              <p
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: 12.5,
                  color: "var(--ink-faint)",
                  margin: 0,
                }}
              >
                NO DESCRIPTION ADDED YET.
              </p>
            )}
          </section>
        </div>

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
            SPEC SHEET
          </div>
          <div style={{ padding: "8px 0" }}>
            {specRows.length === 0 ? (
              <div
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  fontSize: 12,
                  color: "var(--ink-faint)",
                  padding: "14px 18px",
                }}
              >
                NO SPECS ADDED YET.
              </div>
            ) : (
              specRows.map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "12px 18px",
                    borderBottom: "1px dashed var(--line)",
                  }}
                >
                  <row.icon size={15} color="var(--navy)" />
                  <div style={{ minWidth: 70, fontFamily: "var(--font-mono), monospace", fontSize: 11, color: "var(--ink-faint)", textTransform: "uppercase" }}>
                    {row.label}
                  </div>
                  <div style={{ fontFamily: "var(--font-sans), sans-serif", fontSize: 13, fontWeight: 600, color: "var(--ink)", marginLeft: "auto", textAlign: "right" }}>
                    {row.value}
                  </div>
                </div>
              ))
            )}
          </div>
          <div style={{ padding: "16px 18px", borderTop: "1px solid var(--line)" }}>
            <div
              style={{
                fontFamily: "var(--font-sans), sans-serif",
                fontSize: 13,
                color: "var(--ink-soft)",
                lineHeight: 1.6,
                marginBottom: 14,
              }}
            >
              {work.sourceFile
                ? "The source file for this work is available for download. 3D viewers load GLB models converted from the original authoring format."
                : "The original authoring file stays private for now. A downloadable version can be provided on request."}
            </div>
            {work.sourceFile ? (
              <a
                href={work.sourceFile}
                download
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  background: "var(--navy)",
                  color: "var(--bg-page)",
                  border: "none",
                  borderRadius: 8,
                  padding: "11px 18px",
                  fontFamily: "var(--font-sans), sans-serif",
                  fontWeight: 600,
                  fontSize: 13.5,
                  textDecoration: "none",
                  cursor: "pointer",
                }}
              >
                <Download size={15} /> Download source
              </a>
            ) : (
              <Link
                href="/contact"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  background: "transparent",
                  color: "var(--ink)",
                  border: "1px solid var(--line-strong)",
                  borderRadius: 8,
                  padding: "11px 18px",
                  fontFamily: "var(--font-sans), sans-serif",
                  fontWeight: 600,
                  fontSize: 13.5,
                  textDecoration: "none",
                }}
              >
                Request access
              </Link>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}