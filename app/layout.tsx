import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Navbar from "./components/utils/Navbar";
import Footer from "./components/utils/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "CoreDigit X | Product Design & Software Engineering", template: "%s | CoreDigit X" },
  description: "A software studio in Nugegoda, Sri Lanka, designing web and mobile apps, building SaaS products and managing cloud infrastructure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen text-foreground bg-background`}>
        <Providers>
          <a className="skip-link" href="#main">Skip to content</a>
          <Navbar />
          <main id="main" className="studio">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
