import type { Metadata, Viewport } from "next";
import { Fraunces, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  applicationName: "EcoPulse AI",
  title: {
    default: "EcoPulse AI — Environmental Lifestyle & Air Quality Dashboard",
    template: "%s · EcoPulse AI",
  },
  description:
    "Track live outdoor air quality, plan low-impact daily habits, get room-aware indoor air guidance, and explore transparent carbon estimates in one calm workspace.",
  keywords: [
    "EcoPulse",
    "air quality",
    "AQI dashboard",
    "PM2.5",
    "carbon impact calculator",
    "sustainable habits",
    "indoor air quality",
    "environmental lifestyle",
  ],
  authors: [{ name: "EcoPulse SEPM Team" }],
  category: "environment",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "EcoPulse AI — Live Lighter, Breathe Easier",
    description:
      "Live Open-Meteo air quality readings, daily eco plans, indoor air prevention tips, habit streaks, and a transparent carbon calculator.",
    siteName: "EcoPulse AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "EcoPulse AI — Environmental Lifestyle Dashboard",
    description:
      "Live air quality, practical daily eco steps, habit check-ins, and a transparent carbon impact calculator.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  colorScheme: "light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f7f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0c1712" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${fraunces.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-emerald-200/70 selection:text-emerald-950">
        {children}
      </body>
    </html>
  );
}
