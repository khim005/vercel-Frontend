import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import { LanguageProvider } from "@/components/LanguageProvider";
import Footer from "@/components/Footer";

export const languages = ["en", "np"];

export async function generateStaticParams() {
  return languages.map((lang) => ({
    lang: lang,
  }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!languages.includes(lang)) {
    throw new Error("Invalid language");
  }

  return (
        <LanguageProvider lang={lang} >
          <Navbar />
          <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
  );
}