import Link from "next/link";

export default function PullQuote() {
  return (
    <blockquote className="mb-12 border-l-2 border-zinc-200 pl-5 text-base leading-8 sm:mb-16 sm:pl-6 sm:text-lg">
      Cerdenia&apos;s{" "}
      <Link href="/archive/compositions/feuertrunken">
        <em>Feuertrunken</em>
      </Link>{" "}
      … is filled with urgency, intensity, energy, excitement and a flurry of
      sounds both soft and otherwise, percussive and brass pronouncements, and
      endless rhythms … a piece of enormous power that moves from one emotional
      platform to the next, interspersed with moments of tranquility before
      powering on. Waves of sound. It was stimulating and vibrant — a treat to
      hear.
      <cite className="mt-4 block text-sm not-italic">
        —{" "}
        <a href="https://www.dailypress.com/2020/03/10/virginia-symphony-orchestra-offers-exciting-evening-filled-with-sound-and-fury/">
          The Virginia Gazette
        </a>
      </cite>
    </blockquote>
  );
}
