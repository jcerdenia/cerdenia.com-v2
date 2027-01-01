import { notFound } from "next/navigation";

// Unmatched URLs, so that the 404 keeps this language's header and footer.
export default function Page() {
  notFound();
}
