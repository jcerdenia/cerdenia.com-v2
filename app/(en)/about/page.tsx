import About from "@/app/views/About";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata("/about", "en");

export default function Page() {
  return <About lang="en" />;
}
