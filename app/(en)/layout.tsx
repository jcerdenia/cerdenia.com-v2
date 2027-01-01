import SiteLayout from "@/app/components/SiteLayout";
import { siteMetadata } from "@/lib/i18n";

export const metadata = siteMetadata("en");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteLayout lang="en">{children}</SiteLayout>;
}
