import { config, collection, fields, singleton } from "@keystatic/core";

const counsel = "Confirm with Portuguese counsel before changing";

const categories = [
  "Programme",
  "Comparison",
  "Process",
  "Families",
  "Tax",
  "Living",
  "Investment",
  "Citizenship",
].map((label) => ({ label, value: label }));

// git remote get-url origin failed: this repository has no remote named origin.
const githubOwner = "GITHUB_OWNER";

export default config({
  storage: import.meta.env.PROD
    ? { kind: "github", repo: { owner: githubOwner, name: "portugalhqaprogram" } }
    : { kind: "local" },
  ui: {
    navigation: {
      Content: ["insights", "pages"],
      Settings: ["keyFigures", "siteSettings"],
    },
  },
  singletons: {
    keyFigures: singleton({
      label: "Key figures",
      path: "src/data/facts",
      format: { data: "json" },
      schema: {
        investment: fields.text({ label: "Investment", description: counsel }),
        daysPerYear: fields.text({ label: "Days per year", description: counsel }),
        citizenshipYears: fields.text({ label: "Citizenship years", description: counsel }),
        citizenshipNote: fields.text({ label: "Citizenship note", description: counsel }),
        travelArea: fields.text({ label: "Travel area", description: counsel }),
        typicalTimeline: fields.text({ label: "Typical timeline", description: counsel }),
        incentiveRegime: fields.text({ label: "Incentive regime", description: counsel }),
        factsNote: fields.text({ label: "Facts note", description: counsel, multiline: true }),
        figuresLine: fields.text({ label: "Figures line", description: counsel, multiline: true }),
      },
    }),
    siteSettings: singleton({
      label: "Site settings",
      path: "src/data/site",
      format: { data: "json" },
      schema: {
        email: fields.text({ label: "Email" }),
        specialistName: fields.text({ label: "Specialist name" }),
        formEndpoint: fields.text({ label: "Form endpoint" }),
        address: fields.object({
          street: fields.text({ label: "Street" }),
          postalCode: fields.text({ label: "Postal code" }),
          city: fields.text({ label: "City" }),
          country: fields.text({ label: "Country" }),
          countryCode: fields.text({ label: "Country code" }),
          mapsUrl: fields.text({ label: "Maps URL" }),
        }),
        socialLinks: fields.array(
          fields.object({
            label: fields.text({ label: "Label" }),
            href: fields.text({ label: "URL" }),
          }),
          {
            label: "Social links",
            itemLabel: (props) => props.fields.label.value,
          },
        ),
      },
    }),
  },
  collections: {
    insights: collection({
      label: "Insights",
      slugField: "title",
      path: "src/content/insights/*",
      format: { contentField: "body" },
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        description: fields.text({
          label: "Description",
          multiline: true,
          validation: { length: { max: 160 } },
        }),
        category: fields.select({
          label: "Category",
          options: categories,
          defaultValue: "Programme",
        }),
        image: fields.text({
          label: "Image",
          description: "Photo key from src/data/photos.ts, such as lisbonSkylineAlfama. Not a file path.",
        }),
        imageAlt: fields.text({
          label: "Image alt",
          description: "Kept beside the photo key. The page shows the alt text stored in photos.ts.",
        }),
        readTime: fields.text({ label: "Read time" }),
        updated: fields.date({ label: "Updated", validation: { isRequired: true } }),
        body: fields.markdoc({ label: "Body", extension: "md" }),
      },
    }),
    pages: collection({
      label: "Pages",
      slugField: "title",
      path: "src/content/pages/*",
      format: { contentField: "body" },
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        label: fields.text({ label: "Label" }),
        description: fields.text({
          label: "Description",
          multiline: true,
          validation: { length: { max: 160 } },
        }),
        image: fields.text({ label: "Image" }),
        imageAlt: fields.text({ label: "Image alt" }),
        body: fields.markdoc({ label: "Body", extension: "md" }),
      },
    }),
  },
});
