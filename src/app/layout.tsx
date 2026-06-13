import type { Metadata } from "next";
import { Urbanist, Vast_Shadow } from "next/font/google";
import "./globals.css";

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const vastShadow = Vast_Shadow({
  subsets: ["latin"],
  variable: "--font-vast-shadow",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Rifqi Sigwan Nugraha — Data Scientist",
  description:
    "Data Scientist & Backend Engineer — AI, ML pipelines, IoT systems. Telkom University IT, Bank Indonesia Scholar.",
  openGraph: {
    title: "Rifqi Sigwan Nugraha — Data Scientist",
    description:
      "Data Scientist & Backend Engineer — AI, ML pipelines, IoT systems. Telkom University IT, Bank Indonesia Scholar.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${urbanist.variable} ${vastShadow.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[family-name:var(--font-urbanist)] bg-bg text-text">
        {children}
      </body>
    </html>
  );
}
