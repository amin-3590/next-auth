import "bootstrap/dist/css/bootstrap.min.css"
import BootstrapClient from "../components/bootstrapClient";
import Header from "../components/Header";
import Toastify from '@/components/Toastify'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Toastify />
        <BootstrapClient />
      </body>
    </html>
  );
}
