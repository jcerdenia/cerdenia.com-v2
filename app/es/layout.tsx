import SiteLayout from "@/app/components/SiteLayout";
import { siteMetadata } from "@/lib/i18n";

export const metadata = siteMetadata("es");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteLayout lang="es">{children}</SiteLayout>;
}
