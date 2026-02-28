import { Geist, Geist_Mono, Inter } from "next/font/google";
import Navbar from "@/app/components/Navbar"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "UltraEdit",
  description: "A new text editor for beginners",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="inter">
        <Navbar/> 
        {children}
      </body>
    </html>
  );
}
