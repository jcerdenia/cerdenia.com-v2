import Link from "next/link";
import PageTitle from "../components/PageTitle";

export default function Music() {
  return (
    <>
      <PageTitle>Music</PageTitle>

      <div className="space-y-10">
        <p>Under renovation.</p>

        <p>
          Archive: <Link href="/archive/compositions">Compositions</Link>
        </p>
      </div>
    </>
  );
}
