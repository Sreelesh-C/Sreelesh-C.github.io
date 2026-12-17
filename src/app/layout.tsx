import type { Metadata, Viewport } from "next";
import "./globals.css";

const description =
  "Sreelesh C — entry-level AI/ML Engineer working with Python, computer vision, LLM applications and generative AI. Open to AI/ML, data science and data analyst roles in the UAE.";

export const metadata: Metadata = {
  metadataBase: new URL("https://sreelesh-c.github.io"),
  title: "Sreelesh C — AI / ML Engineer",
  description,
  openGraph: {
    title: "Sreelesh C — AI / ML Engineer",
    description,
    url: "https://sreelesh-c.github.io",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#050507" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
