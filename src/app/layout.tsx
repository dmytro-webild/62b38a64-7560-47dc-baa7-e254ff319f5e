import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";



export const metadata: Metadata = {
  title: 'Brightline Web | High-End Digital Design Agency',
  description: 'Premium web design agency crafting high-converting experiences for modern businesses.',
  keywords: ["web design, branding, conversion design, landing pages, digital growth"],
  openGraph: {
    "title": "Brightline Web | Crafting Digital Success",
    "description": "Premium digital design agency.",
    "siteName": "Brightline Web",
    "type": "website"
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} antialiased`}>
          
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
