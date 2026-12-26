import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "BLUMWAY — The Art of Becoming",
  description: "An independent international women's magazine. Stories about inner life, women, culture, living, work and the freedom to do it your way."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="uk"><body>{children}</body></html>;
}
