import "bootstrap/dist/css/bootstrap.min.css"
import BootstrapClient from "../components/bootstrapClient";
import Header from "../components/Header";
import Toastify from '@/components/Toastify'
import { AuthProvider } from "@/context/AuthContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <AuthProvider>
          <Header />
          {children}
          <Toastify />
          <BootstrapClient />
        </AuthProvider>
      </body>
    </html>
  );
}
