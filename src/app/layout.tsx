import type { Metadata } from "next";
import "./globals.css";
import { CVModalProvider } from "@/context/CVModalContext";
import CVModal from "@/components/CVModal";
import CursorGlow from "@/components/background/CursorGlow";

export const metadata: Metadata = {
  title: "Renato Malebo — Full Stack Developer",
  description:
    "Portefólio de Renato Malebo, Desenvolvedor Full Stack de Luanda, Angola. Aplicações web modernas, rápidas e escaláveis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <CVModalProvider>
          <CursorGlow />
          <div className="relative z-10 min-h-screen">{children}</div>
          <CVModal />
        </CVModalProvider>
      </body>
    </html>
  );
}
