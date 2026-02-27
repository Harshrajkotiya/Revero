import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ActivationProvider } from "@/components/ActivationContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Studio | Digital Intelligence",
  description:
    "A futuristic AI / Digital Intelligence Studio website where the interface feels alive.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-background text-foreground transition-colors duration-1000`}
      >
        <ActivationProvider>
          <div className="noise" />
          <div className="relative z-10">{children}</div>
        </ActivationProvider>
      </body>
    </html>
  );
}
