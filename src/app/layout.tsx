import type { Metadata } from "next";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-900.css";
import "./globals.css";
import { BrandLogo } from "@/components/site/brand-logo";
import { Header } from "@/components/site/header";

const description = "Find independent cooks for a shift or a kitchen for your next menu.";

export const metadata: Metadata = {
  metadataBase: new URL("https://yeschef-amber.vercel.app"),
  title: { default: "About | YesChef", template: "%s | YesChef" },
  description,
  openGraph: { type: "website", siteName: "YesChef", title: "YesChef", description },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Header />
        <main id="main" tabIndex={-1} className="site-width flex-1 outline-none">
          {children}
        </main>
        <footer className="mt-12 border-t border-border sm:mt-16">
          <div className="site-width flex min-h-17 flex-wrap items-center justify-between gap-3 py-4 text-xs text-muted-foreground">
            <span className="text-foreground">
              <BrandLogo compact />
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
