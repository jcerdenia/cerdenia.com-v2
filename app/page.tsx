import HeroPhoto from "./components/HeroPhoto";
import SubstackFeed from "./components/SubstackFeed";

export default function Home() {
  return (
    <>
      <SubstackFeed headerText={"Writings"} limit={5} />
    </>
  );
}
