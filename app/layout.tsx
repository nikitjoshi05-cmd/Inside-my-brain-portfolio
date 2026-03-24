// ─────────────────────────────────────────────────────────────────────────────
// Root Layout — sets up fonts, metadata, and ensures full-screen rendering
// ─────────────────────────────────────────────────────────────────────────────
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inside My Brain | Interactive Developer Portfolio",
  description:
    "A 3D neural-network-inspired developer portfolio. Navigate the architecture of thought — explore skills, projects, and research through an immersive spatial interface.",
  keywords: ["developer portfolio", "neural interface", "3D portfolio", "interactive", "Next.js", "Three.js"],
  authors: [{ name: "Nikit" }],
  openGraph: {
    title: "Inside My Brain",
    description: "Explore the architecture of my thoughts.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0F19",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background: "#0B0F19",
      }}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={{
          width: "100%",
          height: "100%",
          margin: 0,
          padding: 0,
          overflow: "hidden",
          background: "#0B0F19",
          position: "fixed",
          inset: 0,
        }}
      >
        {/* Ambient gradient background layer */}
        <div className="ambient-bg" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
