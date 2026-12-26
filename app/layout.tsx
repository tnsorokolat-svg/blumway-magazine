import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "BLUMWAY — The Art of Becoming",
  description: "An independent journal about inner life, people, creativity and places."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="uk"><body>{children}</body></html>;
}
