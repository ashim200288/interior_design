import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="h-full">
        {children}
         <Toaster position="top-right" />
      </body>
    </html>
  );
}
