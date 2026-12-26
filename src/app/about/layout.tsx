import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "about/",
  title: "About",
  description: "Explore my work on tactile sensing and robot control, my research at Southwest Jiaotong University, publications and RoboMaster competition results.",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
