// "use client";
// import { ThemeProvider } from "next-themes";
import Navbar from "@/components/Navbar";
import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

 

export const metadata = {
  title: "Adedeji Adebayo - Web Developer",
  description: "Adedeji Adebayo is a passionate web developer specializing in building modern,fast and user friendly web applications using Next.js, React and Node.js", 
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        </ThemeProvider> */}
          <Navbar/>
          {children}
      </body>
    </html>
  );
}