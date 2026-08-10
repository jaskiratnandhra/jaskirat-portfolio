import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jaskirat Singh Nandhra | Data Engineer",
  description:
    "Portfolio of Jaskirat Singh Nandhra — Data Engineer specializing in Snowflake, Python, AWS, analytics, and AI-powered data applications.",
  keywords: [
    "Jaskirat Singh Nandhra",
    "Data Engineer",
    "Snowflake",
    "Python",
    "AWS",
    "Data Engineering",
    "AI Engineer",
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