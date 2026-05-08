import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Contract Risk Analyzer – Spot Red Flags Before You Sign",
  description: "AI-powered freelance contract analysis. Identify risky clauses, payment traps, and scope creep before you sign."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="547aeece-5b11-4e9d-958a-aeae8c3f8e45"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
