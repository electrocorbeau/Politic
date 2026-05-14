import type { Metadata } from "next";
import { Cinzel, Crimson_Pro } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel", weight: ["400", "600", "700", "800"] });
const crimson = Crimson_Pro({ subsets: ["latin"], variable: "--font-crimson", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "PolitiSim V3",
  description: "A full-stack-feeling client-side political simulator.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${cinzel.variable} ${crimson.variable} font-crimson`}>{children}</body></html>;
}
