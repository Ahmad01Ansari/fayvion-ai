import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Reviews",
  description:
    "Read verified project feedback from teams running FAYVION AI agents, RPA pipelines, and full-stack platforms in production.",
  alternates: {
    canonical: "/reviews",
  },
};

export default function ReviewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
