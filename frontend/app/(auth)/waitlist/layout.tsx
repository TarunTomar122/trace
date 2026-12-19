import { Metadata } from "next";

export const metadata: Metadata = {
  title: "You're in | Trace",
  description: "Trace is open to everyone. Open your feed of the day's AI and tech stories.",
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "You're in | Trace",
    description: "Trace is open to everyone. Open your feed of the day's AI and tech stories.",
    url: "https://www.yourtrace.online/waitlist",
  },
  twitter: {
    title: "You're in | Trace",
    description: "Trace is open to everyone. Open your feed of the day's AI and tech stories.",
  },
};

export default function WaitlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
