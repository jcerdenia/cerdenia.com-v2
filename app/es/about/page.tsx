import About from "@/app/views/About";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata("/about", "es");

export default function Page() {
  return <About lang="es" />;
}
