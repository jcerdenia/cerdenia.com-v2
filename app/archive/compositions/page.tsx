import PageTitle from "../../components/PageTitle";
import CompositionsList from "./CompositionsList";
import { getAllCompositions } from "../../../lib/compositions";

export default function Compositions() {
  const works = getAllCompositions();

  return (
    <>
      <PageTitle>Compositions</PageTitle>

      <CompositionsList works={works} />
    </>
  );
}
