import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jaskirat Singh Nandhra | GenAI Developer & Data Engineer",
  description:
    "Portfolio of Jaskirat Singh Nandhra — GenAI Developer and Snowflake Data Engineer building enterprise AI agents, governed data platforms, and intelligent applications.",
  keywords: [
    "Jaskirat Singh Nandhra",
    "GenAI Developer",
    "AI Agents",
    "Data Engineer",
    "Snowflake",
    "Python",
    "AWS",
    "Data Engineering",
    "Enterprise AI",
    "San Diego",
  ],
  authors: [{ name: "Jaskirat Singh Nandhra" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
