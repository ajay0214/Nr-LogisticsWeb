import "./globals.css";
import Footer from "@/components/footer/Footer";
import HeaderSwitcher from "@/components/header/headerswitcher";
import AppProviders from "@/components/providers/AppProviders";
import { Barlow } from "next/font/google";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-barlow",
});

export const metadata = {
  title: "NR Logistics",
  description: "Reliable logistics solutions for modern businesses.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${barlow.variable} ${barlow.className} app-body`}>
        <AppProviders>
          <HeaderSwitcher />

          <div className="app-content">{children}</div>

          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
