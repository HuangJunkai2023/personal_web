import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "life/",
  title: "Life & Interests",
  description: "A look beyond the robotics lab through photos of karting, road cycling and other activities I enjoy.",
  image: "/life/carting/IMG_20251002_144046.jpg",
});

export default function LifeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
