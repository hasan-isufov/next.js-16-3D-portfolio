"use client";
import Image from "next/image";

import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
} from "../ui/animated-modal";
import Link from "next/link";

import SmoothScroll from "../smooth-scroll";
import { type Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { CmsProject } from "@/sanity/lib/data";
import {
  mapCmsProjectsToProjects,
  ProjectModalContent,
} from "./cms-project-content";
import { useSiteSettings } from "@/contexts/site-settings";

const ProjectsPage = ({
  projects: cmsProjects,
}: {
  projects?: CmsProject[] | null;
}) => {
  const { projectsSectionTitle } = useSiteSettings();
  const projectList = mapCmsProjectsToProjects(cmsProjects);

  return (
    <section id="projects" className="max-w-7xl mx-auto md:h-[130vh]">
      <Link href={"projects"}>
        <h2
          className={cn(
            "flex flex-col  bg-clip-text  text-4xl text-center text-transparent md:text-7xl py-20 ",
            "bg-gradient-to-b from-black/80 to-black/50",
            "dark:bg-gradient-to-b dark:from-white/80 dark:to-white/20 dark:bg-opacity-50 mb-32"
          )}
        >
          {projectsSectionTitle}
        </h2>
      </Link>
      <div className="grid   grid-cols-1 md:grid-cols-3">
        {projectList.map((project) => (
          <Modall key={project.id || project.src} project={project} />
        ))}
      </div>
    </section>
  );
};
const Modall = ({ project }: { project: Project }) => {
  return (
    <div className="flex items-center justify-center">
      <Modal>
        <ModalTrigger className="bg-transparent flex justify-center group/modal-btn">
          <div
            className="relative mt-5  w-[400px] h-auto rounded-lg overflow-hidden"
            style={{ aspectRatio: "3/2" }}
          >
            <Image
              className="absolute w-full h-full top-0 left-0 hover:scale-[1.05] transition-all object-cover"
              src={project.src}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
              loading="lazy"
            />
            <div className="absolute w-full h-1/2 bottom-0 left-0 bg-gradient-to-t from-black via-black/85 to-transparent pointer-events-none">
              <div className="flex flex-col h-full items-start justify-end p-6">
                <div className="text-lg text-left">{project.title}</div>
                <div className="text-xs bg-white text-black rounded-lg w-fit px-2">
                  {project.category}
                </div>
              </div>
            </div>
          </div>
        </ModalTrigger>
        <ModalBody className="md:max-w-4xl md:max-h-[80%] overflow-auto">
          <SmoothScroll isInsideModal={true}>
            <ModalContent>
              <ProjectModalContent project={project} />
            </ModalContent>
          </SmoothScroll>
          <ModalFooter className="gap-4">
            <Link href={project.live} target="_blank">
              <button className="bg-black text-white dark:bg-white dark:text-black text-sm px-2 py-1 rounded-md border border-black w-28">
                Visit
              </button>
            </Link>
          </ModalFooter>
        </ModalBody>
      </Modal>
    </div>
  );
};
export default ProjectsPage;
