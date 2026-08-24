import { config, collection, singleton, fields } from "@keystatic/core";

// ============================================================================
// !!! EDIT THIS BEFORE PUSHING TO GITHUB !!!
// Replace "<YOUR_GITHUB_USERNAME>" with your GitHub username and make sure the
// repo name matches the repository you create (e.g. "portfolio").
// Example: repo: "johnsmith/portfolio"
// ============================================================================
const REPO = "<YOUR_GITHUB_USERNAME>/portfolio";

export default config({
  storage: {
    kind: "github",
    repo: REPO,
    pathPrefix: "website", // content lives in the website/ folder of the repo
  },
  ui: {
    brand: { name: "BD_RevitEngineer CMS" },
    navigation: {
      Works: ["work", "category"],
      Site: ["siteSettings"],
    },
  },
  collections: {
    category: collection({
      label: "Categories",
      slugField: "slug",
      path: "content/categories/*",
      format: "yaml",
      columns: ["name"],
      schema: {
        slug: fields.slug({ name: { label: "Slug" } }),
        name: fields.text({
          label: "Display name",
          validation: { isRequired: true },
        }),
        icon: fields.select({
          label: "Icon",
          description: "Icon shown across the site for this category.",
          options: [
            { label: "Revit / BIM Models", value: "Blocks" },
            { label: "Construction Sets", value: "FileText" },
            { label: "Structural Drawings", value: "Building2" },
            { label: "Renderings", value: "Sparkles" },
            { label: "Interior Designs", value: "PencilRuler" },
            { label: "Landscape Design", value: "Compass" },
            { label: "Plumbing & Electrical", value: "Zap" },
          ],
          defaultValue: "FileText",
        }),
      },
    }),
    work: collection({
      label: "Works",
      slugField: "title",
      path: "content/works/*",
      format: "yaml",
      columns: ["title", "category", "year", "featured"],
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description:
              "Shown on cards and the work page. The URL slug is generated from it automatically.",
            validation: { isRequired: true },
          },
        }),
        category: fields.relationship({
          label: "Category",
          collection: "category",
        }),
        year: fields.text({
          label: "Year",
          description: "e.g. 2026. Works are sorted newest first.",
        }),
        featured: fields.checkbox({
          label: "Show on homepage",
          description: "Featured works appear in the homepage section.",
          defaultValue: false,
        }),
        coverImage: fields.image({
          label: "Cover image",
          description:
            "Main image shown on cards and the work page. Leave empty to use the blueprint placeholder.",
          directory: "public/images/works",
        }),
        gallery: fields.array(
          fields.image({
            label: "Image",
            directory: "public/images/works",
          }),
          {
            label: "More images",
            itemLabel: (props) => props.value?.filename ?? "Image",
          }
        ),
        modelFile: fields.file({
          label: "3D model (.glb)",
          description: "Upload a GLB to show the interactive 3D viewer.",
          directory: "public/models/works",
          publicPath: "/models/works/",
        }),
        sourceFile: fields.file({
          label: "Source file (download)",
          description:
            "Upload the original authoring file (.rvt / .dwg / .skp) to make it downloadable.",
          directory: "public/sources",
          publicPath: "/sources/",
        }),
        description: fields.text({
          label: "Description",
          description: "Detailed write-up shown on the work page.",
          multiline: true,
        }),
        specSheet: fields.conditional(
          fields.checkbox({
            label: "Add spec sheet details",
            description:
              "Enables the Software, Role and Location rows on the work page.",
            defaultValue: false,
          }),
          {
            false: fields.empty(),
            true: fields.object({
              software: fields.text({ label: "Software" }),
              role: fields.text({ label: "Role" }),
              location: fields.text({ label: "Location" }),
            }),
          }
        ),
      },
    }),
  },
  singletons: {
    siteSettings: singleton({
      label: "Site settings",
      path: "content/site",
      format: "yaml",
      schema: {
        heroTitle: fields.text({
          label: "Hero title",
          description: "Main headline on the homepage.",
          multiline: true,
        }),
        heroSubtitle: fields.text({
          label: "Hero subtitle",
          description: "Supporting line under the hero headline.",
          multiline: true,
        }),
        about: fields.text({
          label: "About / bio",
          description: "Short bio used on the about page.",
          multiline: true,
        }),
        skills: fields.array(fields.text({ label: "Skill" }), {
          label: "Skills",
          itemLabel: (props) => props.value || "Skill",
        }),
        education: fields.array(
          fields.object({
            school: fields.text({ label: "School / university" }),
            degree: fields.text({ label: "Degree / program" }),
            period: fields.text({ label: "Period" }),
          }),
          {
            label: "Education",
            itemLabel: (props) =>
              props.fields.degree.value || "Education entry",
          }
        ),
        email: fields.text({ label: "Email" }),
        location: fields.text({ label: "Location" }),
        responseTime: fields.text({
          label: "Response time",
          description: 'e.g. "Within 2 days" — shown on the contact page.',
          defaultValue: "Within 2 days",
        }),
        socials: fields.array(
          fields.object({
            label: fields.text({ label: "Label" }),
            url: fields.text({ label: "URL" }),
          }),
          { label: "Social links" }
        ),
      },
    }),
  },
});