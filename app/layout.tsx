import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { IntroLoader } from "@/components/IntroLoader";
import { ThemeProvider } from "@/components/ThemeProvider";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const description =
  "Portfolio de Alexis Beas, desarrollador de software en Córdoba, Argentina. Experiencia en React, TypeScript, .NET, Node.js y soluciones empresariales.";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl.toString(),
  jobTitle: profile.role,
  description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Córdoba",
    addressCountry: "AR",
  },
  sameAs: [profile.linkedInUrl, profile.githubUrl],
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "NestJS",
    ".NET",
    "ASP.NET Core",
    "Micro Frontends",
    "Backend for Frontend",
  ],
};

export const metadata: Metadata = {
  title: {
    default: "Alexis Beas | Desarrollador de Software en Córdoba",
    template: "%s | Alexis Beas",
  },
  description,
  applicationName: "Portfolio de Alexis Beas",
  metadataBase: siteUrl,
  alternates: {
    canonical: "/",
  },
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    "Alexis Beas",
    "desarrollador de software",
    "Software Developer",
    "Córdoba, Argentina",
    "React",
    "TypeScript",
    ".NET",
    "Node.js",
    "NestJS",
  ],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    title: "Alexis Beas | Desarrollador de Software en Córdoba",
    description,
    siteName: "Portfolio de Alexis Beas",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alexis Beas | Desarrollador de Software en Córdoba",
    description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "TysjHOiPLZyA93rZqf3kpA6z9Okahp36949uMXtqsPU",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0c10" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7fb" },
  ],
};

const themeInitializationScript = `
  try {
    var savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "cyber" || savedTheme === "light") {
      document.documentElement.dataset.theme = savedTheme;
    }
  } catch (error) {
    document.documentElement.dataset.theme = "cyber";
  }
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="es" data-theme="cyber" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitializationScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <IntroLoader />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
