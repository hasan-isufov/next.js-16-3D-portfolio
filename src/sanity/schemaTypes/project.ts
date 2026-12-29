import { defineField, defineType } from "sanity";

const SKILL_OPTIONS = [
  { title: "Next.js", value: "next" },
  { title: "React", value: "react" },
  { title: "TypeScript", value: "ts" },
  { title: "JavaScript", value: "js" },
  { title: "Tailwind CSS", value: "tailwind" },
  { title: "shadcn/ui", value: "shadcn" },
  { title: "Aceternity UI", value: "aceternity" },
  { title: "Framer Motion", value: "framerMotion" },
  { title: "Spline", value: "spline" },
  { title: "Three.js", value: "three" },
  { title: "GSAP", value: "gsap" },
  { title: "Node.js", value: "node" },
  { title: "Express", value: "express" },
  { title: "Python", value: "python" },
  { title: "Prisma", value: "prisma" },
  { title: "PostgreSQL", value: "postgres" },
  { title: "MongoDB", value: "mongo" },
  { title: "Supabase", value: "supabase" },
  { title: "Firebase", value: "firebase" },
  { title: "Sanity", value: "sanity" },
  { title: "OpenAI", value: "openai" },
  { title: "Docker", value: "docker" },
  { title: "Vercel", value: "vercel" },
  { title: "Netlify", value: "netlify" },
  { title: "HTML5", value: "html" },
  { title: "CSS3", value: "css" },
  { title: "Bootstrap", value: "bootstrap" },
  { title: "Vite", value: "vite" },
  { title: "Vue.js", value: "vue" },
  { title: "Chakra UI", value: "chakra" },
  { title: "Socket.io", value: "sockerio" },
  { title: "React Query", value: "reactQuery" },
  { title: "Java", value: "java" },
  { title: "Maven", value: "maven" },
  { title: "C++", value: "cplusplus" },
  { title: "Arduino", value: "arduino" },
];

export const projectType = defineType({
  name: "project",
  title: "Projects",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug / ID",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      description: "e.g. Next.js Project, Movie App Project, Portfolio",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 0,
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "screenshots",
      title: "Screenshots (SlideShow)",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
        },
      ],
    }),
    defineField({
      name: "liveUrl",
      title: "Live Website URL",
      type: "url",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "githubUrl",
      title: "GitHub Repository URL",
      type: "url",
    }),
    defineField({
      name: "frontendSkills",
      title: "Frontend Skills",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: SKILL_OPTIONS,
      },
    }),
    defineField({
      name: "backendSkills",
      title: "Backend Skills",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: SKILL_OPTIONS,
      },
    }),
    defineField({
      name: "content",
      title: "Project Description / Content",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H3", value: "h3" },
            { title: "H4", value: "h4" },
          ],
        },
      ],
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "coverImage",
    },
  },
});
