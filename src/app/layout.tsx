// src/app/layout.tsx

import "./globals.css";
import ReduxProviders from "./ReduxProviders";
import GolobalAlert from "@/components/ui/GolobalAlert";
import ClientNavbarWrapper from "@/components/ui/ClientNavbarWrapper";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body suppressHydrationWarning={true}>
        <ReduxProviders>
          <ClientNavbarWrapper />
          <GolobalAlert />
          {children}
        </ReduxProviders>
      </body>
    </html>
  );
}
