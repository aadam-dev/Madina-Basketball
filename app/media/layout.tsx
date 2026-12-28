import type { Metadata } from "next";

/**
 * The media page itself is a client component, so its SEO metadata lives here
 * in the segment layout.
 */
export const metadata: Metadata = {
  title: "Media",
  description:
    "Photos and videos from Madina Basketball — games, highlights, the court renovation and community events in Libya Quarters, Accra.",
  alternates: { canonical: "/media" },
};

export default function MediaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
