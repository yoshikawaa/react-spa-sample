import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { Header } from "@/components/Header";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="bg-gray-900 min-h-dvh">
        <AuthProvider>
          <Header />
          <main className="container mx-auto px-4 flex items-center justify-center min-h-[80vh]">
            <div className="bg-white shadow-md rounded-lg p-8 min-w-[400px]">
              {children}
            </div>
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
