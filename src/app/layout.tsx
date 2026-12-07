import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Noto_Serif_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { CountdownProvider } from "@/components/countdown/CountdownProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  variable: "--font-devanagari",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070E12",
};

export const metadata: Metadata = {
  title: "EK PAHADI KAHANI — Aayush Joshi & Pooja Pathak",
  description:
    "Join the Joshi & Pathak families in Kathgodam, Uttarakhand (25–29 January 2027) for Ek Pahadi Kahani — a Kumaoni wedding celebration of Aayush & Pooja.",
  openGraph: {
    title: "EK PAHADI KAHANI — Aayush & Pooja",
    description:
      "25–29 January 2027 • Kathgodam, Uttarakhand. Two families, one Himalayan story.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${devanagari.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden bg-[#F8F3EA] text-[#1A1614] font-sans selection:bg-[#9A2A1D] selection:text-[#F8F3EA]">
        <CountdownProvider>{children}</CountdownProvider>
      </body>
    </html>
  );
}
