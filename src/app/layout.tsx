import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { BackToTopButton } from "@/components/ui/back-to-top";
import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { ScrollProgressBar } from "@/components/ui/scroll-progress-bar";
import { ThemeProvider } from "@/components/ui/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  display: "swap"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap"
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ahmed-portfolio-eta-ten.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ahmed Ben Elghali | AI & Data Engineering · Startup Co-founder",
    template: "%s | Ahmed Ben Elghali"
  },
  description:
    "Portfolio of Ahmed Ben Elghali — AI & Data Engineering student at EPI Digital School and Co-founder of FixiTechPRO.",
  keywords: [
    "Ahmed Ben Elghali",
    "AI and Data Engineering",
    "Machine Learning",
    "FixiTechPRO",
    "Python",
    "Next.js",
    "n8n",
    "Portfolio"
  ],
  authors: [{ name: "Ahmed Ben Elghali", url: siteUrl }],
  creator: "Ahmed Ben Elghali",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Ahmed Ben Elghali",
    title: "Ahmed Ben Elghali | AI & Data Engineering · Startup Co-founder",
    description:
      "AI & Data Engineering student at EPI Digital School and Co-founder of FixiTechPRO. Explore AI workflows, data tools, and live B2B SaaS products."
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed Ben Elghali | AI & Data Engineering · Startup Co-founder",
    description:
      "AI & Data Engineering student at EPI Digital School and Co-founder of FixiTechPRO."
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" }
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
  }
};

export const viewport: Viewport = {
  themeColor: "#091b2a"
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('portfolio-theme');
    if (stored === 'light') document.documentElement.classList.add('light');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-canvas text-ink antialiased">
        <ThemeProvider>
          <ScrollProgressBar />
          <AnimatedBackground />
          <Navbar />
          <div className="relative z-10">{children}</div>
          <Footer />
          <BackToTopButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
