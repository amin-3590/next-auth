import "bootstrap/dist/css/bootstrap.min.css"
import BootstrapClient from "../../components/bootstrapClient";
import Header from "../../components/Header";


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
        <BootstrapClient />
      </body>
    </html>
  );
}
