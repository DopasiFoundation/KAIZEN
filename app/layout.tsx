import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaizen Strategic Consultants Impex (Pvt.) Ltd. | Infinite Best Practices. Lasting Impact",
  description:
    "A Pakistan-based, mission-driven commercial enterprise expanding responsible access to innovative diagnostics, medicines and climate-resilience technologies.",
  keywords: [
    "Kaizen Strategic Consultants",
    "Pluslife TB Pakistan",
    "Healthcare Market Access Pakistan",
    "Point of Care Diagnostics",
    "DRAP Compliance",
    "Climate Resilience Technologies",
    "Social Impact Charter",
  ],
  authors: [{ name: "Kaizen Strategic Consultants Impex (Pvt.) Ltd." }],
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Kaizen Strategic Consultants | Infinite Best Practices. Lasting Impact",
    description: "Mission-driven commercial enterprise accelerating equitable access to health and climate innovations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col font-sans bg-stone-50 text-stone-900 antialiased">
        {children}
      </body>
    </html>
  );
}
