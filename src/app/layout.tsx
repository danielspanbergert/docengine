import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DocEngine — Webdesign für Zahnarztpraxen",
  description:
    "Wir analysieren, modernisieren und sichern Ihre digitale Präsenz — spezialisiert ausschließlich auf Zahnarztpraxen in Deutschland.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
