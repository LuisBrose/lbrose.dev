import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const profileDescription = "Luis Brose works for the Universitäts- und Hansestadt Greifswald and has experience in Odoo ERP, Python, product design, and user experience.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Luis Brose",
  "jobTitle": "Software Developer",
  "description": profileDescription,
  "url": "https://lbrose.dev",
  "sameAs": [
    "https://github.com/LuisBrose",
    "https://www.linkedin.com/in/luisbrose/"
  ],
  "worksFor": {
    "@type": "Organization",
    "name": "Universitäts- und Hansestadt Greifswald",
    "alternateName": "Stadt Greifswald",
    "url": "https://www.greifswald.de/de/"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Stralsund",
    "addressCountry": "DE"
  }
}

export const metadata: Metadata = {
  title: "Luis Brose - Software Developer",
  description: profileDescription,
  icons: {
    icon: [
      { url: "/icon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon/favicon.ico", sizes: "any" },
    ],
    apple: "/icon/apple-touch-icon.png",
  },
  manifest: "/icon/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <TooltipProvider>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            <Toaster />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
