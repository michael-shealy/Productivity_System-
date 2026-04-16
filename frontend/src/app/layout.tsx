import type { Metadata, Viewport } from "next";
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

export const metadata: Metadata = {
  title: "Daily System",
  description: "Identity-focused productivity dashboard",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    title: "Daily System",
    description: "Identity-focused productivity dashboard",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090b",
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t&&t!=='default'){document.documentElement.setAttribute('data-theme',t);var s={'dawn':'light','focus':'dark','forest':'dark','mono':'dark'};document.documentElement.style.colorScheme=s[t]||'dark';}else{document.documentElement.style.colorScheme='dark';}var f=localStorage.getItem('font-size');if(f&&f!=='default'){document.documentElement.setAttribute('data-font-size',f);}else{document.documentElement.removeAttribute('data-font-size');}}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
