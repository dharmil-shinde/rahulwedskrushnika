import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Tiro_Devanagari_Marathi } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import EntryGate from "@/components/EntryGate/EntryGate";
import { ENTERED_KEY } from "@/lib/session";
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

/** Runs before paint: if the visitor already entered this session, skip the temple gate. */
const skipGateScript = `try{if(sessionStorage.getItem(${JSON.stringify(ENTERED_KEY)})==="1")document.documentElement.dataset.entered="1"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${greatVibes.variable} ${tiroMarathi.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: skipGateScript }} />
      </head>
      <body>
        <Providers>
          <div className="relative mx-auto min-h-dvh w-full max-w-[600px] overflow-x-clip bg-ivory shadow-[0_0_60px_rgba(0,0,0,0.5)] botanical-bg">
            <Header />
            {children}
            <Footer />
          </div>
          <MobileNavigation />
          <EntryGate />
        </Providers>
      </body>
    </html>
  );
}
