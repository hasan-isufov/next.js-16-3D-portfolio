import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Site Title",
      type: "string",
      description: "Main browser tab & SEO title (e.g. Hasan Isufov | AI Enthusiast)",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "Author Name",
      type: "string",
      description: "Displayed in Hero, Header, and Footer",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "heroGreeting",
      title: "Hero Greeting",
      type: "string",
      initialValue: "Hi, I am",
    }),
    defineField({
      name: "role",
      title: "Role / Subtitle",
      type: "string",
      description: "Shown under your name in the Hero section (e.g. AI Enthusiast)",
      initialValue: "AI Enthusiast",
    }),
    defineField({
      name: "shortDescription",
      title: "Short Description (SEO / OpenGraph)",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "longDescription",
      title: "Long Description (Meta Description)",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "email",
      title: "Contact Email",
      type: "string",
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: "siteUrl",
      title: "Site URL",
      type: "url",
    }),
    defineField({
      name: "resumeUrl",
      title: "Resume / CV URL",
      type: "url",
    }),
    defineField({
      name: "githubUrl",
      title: "GitHub URL",
      type: "url",
    }),
    defineField({
      name: "linkedinUrl",
      title: "LinkedIn URL",
      type: "url",
    }),
    defineField({
      name: "projectsSectionTitle",
      title: "Projects Section Title",
      type: "string",
      initialValue: "Projects",
    }),
    defineField({
      name: "contactSectionTitle",
      title: "Contact Section Title",
      type: "string",
      initialValue: "LET'S WORK TOGETHER",
    }),
    defineField({
      name: "keywords",
      title: "SEO Keywords",
      type: "array",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "author",
    },
  },
});
