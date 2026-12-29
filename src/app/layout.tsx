import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Priyanka Panda — Backend Developer",
  description:
    "Backend developer specializing in Node.js, TypeScript, and scalable REST APIs — JWT-secured auth, real-time game backends, and AI-integrated platforms.",
  keywords: [
    "Priyanka Panda",
    "Backend Engineer",
    "Backend Developer",
    "Node.js",
    "TypeScript",
    "Express.js",
    "REST API",
    "MongoDB",
    "AWS",
  ],
  openGraph: {
    title: "Priyanka Panda — Backend Developer",
    description:
      "Backend developer building Node.js & TypeScript APIs — auth, real-time game backends, and AI-integrated platforms.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07110f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${hanken.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        {/* Apply saved theme before first paint to avoid a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
