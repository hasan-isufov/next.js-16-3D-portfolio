import HomeClient from "@/components/home-client";
import { getCmsProjects } from "@/sanity/lib/data";

export const revalidate = 60;

export default async function MainPage() {
  const projects = await getCmsProjects();
  return <HomeClient projects={projects} />;
}
