import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "contact/",
  title: "Contact",
  description: "Get in touch with Junkai Huang about robotics and embedded systems. Download my Chinese résumés for robotics and firmware roles.",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
