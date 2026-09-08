import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  verification: {
  google: "Z83mxgcd7wX9NsH-5bbM9DfZXhhS1barO6tsFGx2tvI",
},
  title: "Esme Vera | Full-Stack Developer & Digital Communicator",
  description:
    "Portfolio of Esme Vera — a Business Management graduate and digital professional focused on full-stack web development, content creation, digital communication, research, and technology.",
  keywords: [
    "Esme Vera",
    "Full-Stack Developer",
    "Web Developer",
    "Digital Communicator",
    "Business Management",
    "React Developer",
    "Next.js Developer",
    "Node.js",
    "MongoDB",
    "Content Creation",
    "Digital Communication",
  ],
  authors: [{ name: "Esme Vera" }],
  creator: "Esme Vera",
  openGraph: {
    title: "Esme Vera | Full-Stack Developer & Digital Communicator",
    description:
      "Explore Esme Vera's work across full-stack development, digital communication, content creation, and technology.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}