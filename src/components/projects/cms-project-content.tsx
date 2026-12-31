"use client";

import dynamic from "next/dynamic";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { FloatingDock } from "@/components/ui/floating-dock";

const SlideShow = dynamic(() => import("@/components/slide-show"), {
  ssr: false,
  loading: () => <div className="w-full aspect-video rounded-lg bg-muted/30 animate-pulse" />,
});
import projects, {
  PROJECT_SKILLS,
  ProjectsLinks,
  type Project,
  type Skill,
} from "@/data/projects";
import type { CmsProject } from "@/sanity/lib/data";

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <TypographyP className="font-mono mb-4">{children}</TypographyP>
    ),
    h3: ({ children }) => (
      <TypographyH3 className="my-4 mt-8">{children}</TypographyH3>
    ),
    h4: ({ children }) => (
      <h4 className="text-lg font-bold my-3 mt-6">{children}</h4>
    ),
  },
};

function resolveSkills(keys: string[]): Skill[] {
  const skillMap = PROJECT_SKILLS as Record<string, Skill>;
  return keys
    .map((key) => skillMap[key])
    .filter((skill): skill is Skill => Boolean(skill));
}

export function mapCmsProjectsToProjects(
  cmsProjects?: CmsProject[] | null
): Project[] {
  if (!cmsProjects || cmsProjects.length === 0) {
    return projects;
  }

  const mappedCms: Project[] = cmsProjects.map((item) => ({
    id: item.id,
    category: item.category,
    title: item.title,
    src: item.src,
    screenshots: item.screenshots,
    live: item.live,
    github: item.github,
    skills: {
      frontend: resolveSkills(item.frontendSkillKeys),
      backend: resolveSkills(item.backendSkillKeys),
    },
    content: (
      <div>
        {item.portableContent && item.portableContent.length > 0 && (
          <PortableText
            value={item.portableContent}
            components={portableTextComponents}
          />
        )}
        <ProjectsLinks live={item.live} repo={item.github} />
        {item.screenshots.length > 0 && <SlideShow images={item.screenshots} />}
      </div>
    ),
  }));

  const cmsIds = new Set(mappedCms.map((p) => p.id.toLowerCase()));
  const remainingStatic = projects.filter(
    (p) => !cmsIds.has(p.id.toLowerCase())
  );

  return [...mappedCms, ...remainingStatic];
}

export function ProjectModalContent({ project }: { project: Project }) {
  return (
    <>
      <h4 className="text-lg md:text-2xl text-neutral-600 dark:text-neutral-100 font-bold text-center mb-8">
        {project.title}
      </h4>
      <div className="flex flex-col md:flex-row md:justify-evenly max-w-screen overflow-hidden md:overflow-visible">
        <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
          <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500">
            Frontend
          </p>
          {project.skills.frontend?.length > 0 && (
            <FloatingDock items={project.skills.frontend} />
          )}
        </div>
        {project.skills.backend?.length > 0 && (
          <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
            <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500">
              Backend
            </p>
            <FloatingDock items={project.skills.backend} />
          </div>
        )}
      </div>
      <div>{project.content}</div>
    </>
  );
}
