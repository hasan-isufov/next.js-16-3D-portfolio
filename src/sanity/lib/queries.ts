import { groq } from "next-sanity";

export const SITE_SETTINGS_QUERY = groq`*[_type == "siteSettings"][0]{
  title,
  author,
  heroGreeting,
  role,
  shortDescription,
  longDescription,
  email,
  siteUrl,
  resumeUrl,
  githubUrl,
  linkedinUrl,
  projectsSectionTitle,
  contactSectionTitle,
  keywords
}`;

export const PROJECTS_QUERY = groq`*[_type == "project"] | order(order asc, _createdAt asc){
  "id": coalesce(slug.current, _id),
  title,
  category,
  "coverImageUrl": coverImage.asset->url,
  "screenshotUrls": screenshots[].asset->url,
  liveUrl,
  githubUrl,
  frontendSkills,
  backendSkills,
  content
}`;
