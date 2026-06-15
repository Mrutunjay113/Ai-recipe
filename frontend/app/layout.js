import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import ThemeProvider from "./provider/ThemeProvier";
import { Toaster } from "@/components/ui/sonner";
import { ClerkProvider } from "@clerk/nextjs";
import Header from "@/components/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Home | Vannos AI",
  description: "Vannos AI is a platform for AI-powered solutions",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={` ${montserrat.variable} ${inter.variable}  ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="">
        <ClerkProvider>
          <ThemeProvider>
            <Header />
            <main className="min-h-screen ">{children}</main>
            <footer className="py-4 px-4 border-t">
              <div className="container mx-w-6xl mx-auto flex justify-between items-center">
                <p>© 2026 Vannos AI. All rights reserved.</p>
              </div>
            </footer>
          </ThemeProvider>
        </ClerkProvider>{" "}
        <Toaster richColors closeButton />
      </body>
    </html>
  );
}
