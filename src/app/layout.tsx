import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudyStack — Your study space",
  description: "Organise courses, assignments, notes, and study time in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
