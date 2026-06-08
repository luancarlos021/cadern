import { getGlobalSettings } from "@/services/global";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const globalData = await getGlobalSettings();

  // Pegamos o primeiro item do array
  const global = globalData[0];

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Header churchName={global?.churchName || "Minha Igreja"} />
        <main className="flex-1">
          {children}
        </main>
        <Footer global={global} />
      </body>
    </html>
  );
}
