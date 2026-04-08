import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "TITAN | Premium Fitness Club",
  description: "Experience state of the art equipment, modern facilities, and expert training at TITAN.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-50 font-sans selection:bg-rose-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
