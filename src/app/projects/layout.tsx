import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "projects/",
  title: "Robotics & Engineering Projects",
  description: "See how I built robotics systems, from simulated five-finger manipulation and real-world robot learning to RoboMaster control and custom electronics.",
  image: "/playback/ego2skill.webp",
});

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
