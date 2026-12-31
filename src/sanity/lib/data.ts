import { cache } from "react";
import type { TypedObject } from "@portabletext/types";
import { config as defaultConfig } from "@/data/config";
import { client } from "./client";
import { isSanityConfigured } from "../env";
import { PROJECTS_QUERY, SITE_SETTINGS_QUERY } from "./queries";

export interface SiteSettings {
  title: string;
  author: string;
  heroGreeting: string;
  role: string;
  shortDescription: string;
  longDescription: string;
  email: string;
  siteUrl: string;
  resumeUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  projectsSectionTitle: string;
  contactSectionTitle: string;
  keywords: string[];
}

export interface CmsProject {
  id: string;
  title: string;
  category: string;
  src: string;
  screenshots: string[];
  live: string;
  github?: string;
  frontendSkillKeys: string[];
  backendSkillKeys: string[];
  portableContent?: TypedObject[];
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  title: defaultConfig.title,
  author: defaultConfig.author,
  heroGreeting: "Hi, I am",
  role: "AI Enthusiast",
  shortDescription: defaultConfig.description.short,
  longDescription: defaultConfig.description.long,
  email: defaultConfig.email,
  siteUrl: defaultConfig.site,
  resumeUrl:
    "https://drive.google.com/file/d/1flQXk6pESYFqvxGYru-oHJUE1GMGY_5q/view?usp=sharing",
  githubUrl: defaultConfig.social.github,
  linkedinUrl: defaultConfig.social.linkedin,
  projectsSectionTitle: "Projects",
  contactSectionTitle: "LET'S WORK TOGETHER",
  keywords: defaultConfig.keywords,
};

function conceptCopy(id: string, paragraphs: string[]): TypedObject[] {
  return paragraphs.map((text, index) => ({
    _type: "block",
    _key: `${id}-paragraph-${index + 1}`,
    style: "normal",
    markDefs: [],
    children: [
      {
        _type: "span",
        _key: `${id}-span-${index + 1}`,
        text,
        marks: [],
      },
    ],
  })) as TypedObject[];
}

/**
 * These are self-initiated portfolio concepts, not client commissions.
 * Their linked pages are working visual demos with fictional brands/sample data.
 */
const CONCEPT_DEMO_PROJECTS: CmsProject[] = [
  {
    id: "concept-northline-studio",
    title: "Northline Studio",
    category: "Concept Demo · Business Website",
    src: "/assets/concepts/northline-studio.svg",
    screenshots: ["/assets/concepts/northline-studio.svg"],
    live: `${defaultConfig.site}/concept-projects#northline-studio`,
    frontendSkillKeys: ["next", "react", "ts", "tailwind"],
    backendSkillKeys: [],
    portableContent: conceptCopy("northline-studio", [
      "A self-initiated website concept for a fictional UK creative studio. It demonstrates a clear service proposition, responsive layout, accessible navigation and enquiry-focused page structure.",
      "This is a portfolio demo created to demonstrate design and frontend development skills. Northline Studio is fictional and this is not a commissioned client website.",
    ]),
  },
  {
    id: "concept-morrow-market",
    title: "Morrow Market",
    category: "Concept Demo · E-commerce UI",
    src: "/assets/concepts/morrow-market.svg",
    screenshots: ["/assets/concepts/morrow-market.svg"],
    live: `${defaultConfig.site}/concept-projects#morrow-market`,
    frontendSkillKeys: ["next", "react", "ts", "tailwind"],
    backendSkillKeys: [],
    portableContent: conceptCopy("morrow-market", [
      "A self-initiated e-commerce storefront concept for a fictional homeware brand. The demo explores product discovery, category navigation, product cards and a responsive shopping layout.",
      "This is a visual frontend prototype only. The products are fictional and checkout, payments, stock and order processing are not connected.",
    ]),
  },
  {
    id: "concept-ledgerline",
    title: "Ledgerline",
    category: "Concept Demo · Dashboard UI",
    src: "/assets/concepts/ledgerline.svg",
    screenshots: ["/assets/concepts/ledgerline.svg"],
    live: `${defaultConfig.site}/concept-projects#ledgerline`,
    frontendSkillKeys: ["next", "react", "ts", "tailwind"],
    backendSkillKeys: [],
    portableContent: conceptCopy("ledgerline", [
      "A self-initiated dashboard concept for a fictional small-business finance product. It demonstrates how summary metrics, transactions and account activity can be organised into a clear responsive interface.",
      "All figures and transactions shown are invented sample data. This demo is not connected to a bank, accounting platform or real customer account.",
    ]),
  },
];

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  if (!isSanityConfigured || !client) {
    return DEFAULT_SITE_SETTINGS;
  }

  try {
    const data =
      process.env.NODE_ENV === "development"
        ? await client.fetch(SITE_SETTINGS_QUERY, {}, { cache: "no-store" })
        : await client.fetch(
            SITE_SETTINGS_QUERY,
            {},
            { next: { revalidate: 60, tags: ["siteSettings"] } }
          );

    if (!data) {
      return DEFAULT_SITE_SETTINGS;
    }

    return {
      title: data.title || DEFAULT_SITE_SETTINGS.title,
      author: data.author || DEFAULT_SITE_SETTINGS.author,
      heroGreeting: data.heroGreeting || DEFAULT_SITE_SETTINGS.heroGreeting,
      role: data.role || DEFAULT_SITE_SETTINGS.role,
      shortDescription:
        data.shortDescription || DEFAULT_SITE_SETTINGS.shortDescription,
      longDescription:
        data.longDescription || DEFAULT_SITE_SETTINGS.longDescription,
      email: data.email || DEFAULT_SITE_SETTINGS.email,
      siteUrl: data.siteUrl || DEFAULT_SITE_SETTINGS.siteUrl,
      resumeUrl: data.resumeUrl || DEFAULT_SITE_SETTINGS.resumeUrl,
      githubUrl: data.githubUrl || DEFAULT_SITE_SETTINGS.githubUrl,
      linkedinUrl: data.linkedinUrl || DEFAULT_SITE_SETTINGS.linkedinUrl,
      projectsSectionTitle:
        data.projectsSectionTitle || DEFAULT_SITE_SETTINGS.projectsSectionTitle,
      contactSectionTitle:
        data.contactSectionTitle || DEFAULT_SITE_SETTINGS.contactSectionTitle,
      keywords:
        Array.isArray(data.keywords) && data.keywords.length > 0
          ? data.keywords
          : DEFAULT_SITE_SETTINGS.keywords,
    };
  } catch (error) {
    console.error("Failed to fetch siteSettings from Sanity:", error);
    return DEFAULT_SITE_SETTINGS;
  }
});

export const getCmsProjects = cache(async (): Promise<CmsProject[]> => {
  if (!isSanityConfigured || !client) {
    return CONCEPT_DEMO_PROJECTS;
  }

  try {
    const data =
      process.env.NODE_ENV === "development"
        ? await client.fetch(PROJECTS_QUERY, {}, { cache: "no-store" })
        : await client.fetch(
            PROJECTS_QUERY,
            {},
            { next: { revalidate: 60, tags: ["project"] } }
          );

    if (!Array.isArray(data) || data.length === 0) {
      return CONCEPT_DEMO_PROJECTS;
    }

    const cmsProjects: CmsProject[] = data.map((item: any) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      src:
        item.coverImageUrl ||
        "/assets/projects-screenshots/myportfolio/hasan-isufov.png",
      screenshots: Array.isArray(item.screenshotUrls)
        ? item.screenshotUrls.filter(Boolean)
        : [],
      live: item.liveUrl || "#",
      github: item.githubUrl || undefined,
      frontendSkillKeys: Array.isArray(item.frontendSkills)
        ? item.frontendSkills
        : [],
      backendSkillKeys: Array.isArray(item.backendSkills)
        ? item.backendSkills
        : [],
      portableContent: Array.isArray(item.content) ? item.content : undefined,
    }));

    return [...CONCEPT_DEMO_PROJECTS, ...cmsProjects];
  } catch (error) {
    console.error("Failed to fetch projects from Sanity:", error);
    return CONCEPT_DEMO_PROJECTS;
  }
});
