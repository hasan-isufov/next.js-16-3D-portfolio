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

export async function getSiteSettings(): Promise<SiteSettings> {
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
}

export async function getCmsProjects(): Promise<CmsProject[] | null> {
  if (!isSanityConfigured || !client) {
    return null;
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
      return null;
    }

    return data.map((item: any) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      src: item.coverImageUrl || "/assets/projects-screenshots/myportfolio/hasan-isufov.png",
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
  } catch (error) {
    console.error("Failed to fetch projects from Sanity:", error);
    return null;
  }
}
