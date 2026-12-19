import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get Started | Trace",
  description: "Pick the topics that order your Trace feed and choose whether to get the morning email.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

