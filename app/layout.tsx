import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://soumikpaul.in"),
  title: {
    default: "Soumik Paul",
    template: "%s | Soumik Paul",
  },
  description:
    "Engineering, management and organisational leadership. Personal professional website of Soumik Paul.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Soumik Paul",
    description:
      "Engineering, management and organisational leadership.",
    url: "https://soumikpaul.in",
    siteName: "Soumik Paul",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
