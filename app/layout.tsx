import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1020" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://acostadev.dev"),

  title: {
    default: "Andre Acosta Medina | Software Developer - AcostaDev",
    template: "%s | AcostaDev",
  },

  description:
    "Portafolio profesional de Lougui Andre Acosta Medina. Desarrollador de Software y estudiante de Ingeniería de Sistemas en la Universidad Peruana Unión (UPeU). Especializado en desarrollo Full Stack, APIs REST y arquitectura de software.",

  applicationName: "AcostaDev",

  keywords: [
    "AcostaDev",
    "Andre Acosta Medina",
    "Lougui Andre Acosta Medina",
    "Software Developer",
    "Ingeniería de Sistemas",
    "Full Stack Developer",
    "Backend Developer",
    "Desarrollador de Software Perú",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "PostgreSQL",
    "UPeU",
    "Kerigma",
    "HIS UPeU",
  ],

  authors: [
    {
      name: "Andre Acosta Medina",
      url: "https://acostadev.dev",
    },
  ],

  creator: "Andre Acosta Medina",
  publisher: "AcostaDev",

  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "https://acostadev.dev/",
    title: "Andre Acosta Medina | Software Developer - AcostaDev",
    description:
      "Desarrollo de software, aplicaciones web modernas, APIs REST, soluciones Full Stack y arquitectura de software.",
    siteName: "AcostaDev",
  },

  twitter: {
    card: "summary",
    title: "Andre Acosta Medina | AcostaDev",
    description:
      "Portafolio profesional de desarrollo de software, ingeniería de sistemas y soluciones tecnológicas.",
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

  category: "technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning className="dark">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('portfolio-theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (saved === 'dark' || (!saved && prefersDark) || !saved) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased selection:bg-[var(--accent-primary)] selection:text-[#0B1020]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-[var(--accent-primary)] text-[#0B1020] font-semibold rounded-md shadow-md outline-none"
        >
          Saltar al contenido principal
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
