import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { IntroLoader } from "@/components/IntroLoader";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const description =
  "Portfolio profesional de Alexis Beas, Software Developer en Córdoba, Argentina. Experiencia en desarrollo frontend, proyectos empresariales y arquitectura de software.";

export const metadata: Metadata = {
  title: {
    default: "Alexis Beas — Software Developer",
    template: "%s | Alexis Beas",
  },
  description,
  applicationName: "Alexis Beas — Portfolio",
  openGraph: {
    type: "website",
    locale: "es_AR",
    title: "Alexis Beas — Software Developer",
    description,
    siteName: "Alexis Beas",
  },
  twitter: {
    card: "summary",
    title: "Alexis Beas — Software Developer",
    description,
  },
  robots: {
    index: true,
    follow: true,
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
