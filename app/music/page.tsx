import PageTitle from "../components/PageTitle";
import CompositionsList from "./CompositionsList";
import { getAllCompositions } from "../../lib/compositions";

export default function Compositions() {
  const works = getAllCompositions();

  return (
    <>
      <PageTitle>Music</PageTitle>

      <CompositionsList works={works} />
    </>
  );
}
