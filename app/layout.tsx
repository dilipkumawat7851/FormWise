import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";

// Fonts are loaded via a <link> tag (see below) rather than next/font/google so
// that `npm run build` does not require network access to Google's font CDN.
// The font stacks in globals.css already provide solid system-font fallbacks
// if the stylesheet request is ever blocked (e.g. offline development).

export const metadata: Metadata = {
  title: "FormWise — Secure AI-Powered Document & Eligibility Assistant",
  description:
    "Upload your documents, let AI extract and validate the required information, and understand your eligibility through a secure AI-assisted workflow.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
