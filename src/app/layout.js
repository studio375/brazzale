import { Header } from "@/components/Library/Header/Header";
import "./globals.scss";
import SmoothScroll from "@/components/Utility/SmoothScroll";
import localFont from "next/font/local";
import {Footer} from "@/components/Library/Footer/Footer";

const Bethany = localFont({
  src: [
    { 
      path: "../assets/fonts/BethanyElingston-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-bethany",
  weight: "400",
});

const Aeonik = localFont({
  src: [
    { 
      path: "../assets/fonts/AeonikTRIAL-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    { 
      path: "../assets/fonts/AeonikTRIAL-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-aeonik",
  weight: "400",
});

export const metadata = {
  title: "Next375 - A Next.js Starter Kit",
  description:
    "A Next.js starter kit for building modern web applications, by Studio375.",
};

export default function RootLayout({ children }) {
  console.log(children);
  return (
    <html lang="it-IT">
      <body className={`${Aeonik.variable} ${Bethany.variable} antialiased`}>
        <Header />
        <SmoothScroll>
          <div id="content">{children}</div>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
