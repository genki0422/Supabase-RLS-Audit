import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Supabase RLS Audit — Sample Report",
  description: "Anonymised sample. Prepared by Cenk AI Studios.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
