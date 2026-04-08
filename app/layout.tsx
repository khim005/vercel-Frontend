import "./globals.css";
import { ThemeProvider } from 'next-themes';


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}