import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource-variable/manrope";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { business } from "@/config/business";
import { clinicSchema } from "@/lib/seo";

export const metadata = {
  metadataBase: business.siteUrl ? new URL(business.siteUrl) : undefined,
  title: {
    default: `${business.name} | Dentist & Skin Clinic in Gomti Nagar, Lucknow`,
    template: `%s | ${business.name}`,
  },
  description:
    "Dental and skin care in Gomti Nagar, Lucknow with Dr. Nootan Singh, dental surgeon and clinical cosmetologist. Open Monday to Saturday 11 am – 8 pm.",
  applicationName: business.name,
  formatDetection: { telephone: true, address: true },
};

export const viewport = {
  themeColor: "#faf8f5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-ivory"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicSchema()) }}
        />
      </body>
    </html>
  );
}
