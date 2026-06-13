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
  title: "Jayesh Patil — Product Designer Portfolio",
  description:
    "UI/UX Designer & Full Stack Developer crafting visually stunning, user-centric interfaces.",
  openGraph: {
    title: "Jayesh Patil — Product Designer Portfolio",
    description:
      "UI/UX Designer & Full Stack Developer crafting visually stunning, user-centric interfaces.",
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
      <body className="min-h-full flex flex-col font-[family-name:var(--font-urbanist)]">
        {children}
      </body>
    </html>
  );
}
