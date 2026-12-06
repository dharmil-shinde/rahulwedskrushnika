import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Tiro_Devanagari_Marathi } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import SacredTouchIntro from "@/components/SacredTouchIntro/SacredTouchIntro";
import BackgroundMusic from "@/components/BackgroundMusic/BackgroundMusic";
import { introStartScript } from "@/components/SacredTouchIntro/startScript";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import MobileNavigation from "@/components/MobileNavigation/MobileNavigation";
import { coupleNames, tagline, weddingDate } from "@/data/wedding";
import { formatDate } from "@/lib/dates";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
});

const tiroMarathi = Tiro_Devanagari_Marathi({
  variable: "--font-tiro-marathi",
  subsets: ["devanagari", "latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: `${coupleNames} | Shubh Vivah`,
  description: `${tagline} Join us on ${formatDate(weddingDate)}.`,
};

export const viewport: Viewport = {
  themeColor: "#6b2529",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${greatVibes.variable} ${tiroMarathi.variable} antialiased`}
    >
      <body>
        <Providers>
          <div className="relative min-h-dvh w-full overflow-x-clip paper-texture">
            <Header />
            {children}
            <Footer />
          </div>
          <MobileNavigation />
          <BackgroundMusic />
          <SacredTouchIntro />
          {/* Starts the intro as soon as its images are ready, before hydration */}
          <script dangerouslySetInnerHTML={{ __html: introStartScript }} />
        </Providers>
      </body>
    </html>
  );
}
