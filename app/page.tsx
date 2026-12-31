import HeroPhoto from "./components/HeroPhoto";
import SubstackFeed from "./components/SubstackFeed";

export default function Home() {
  return (
    <>
      <HeroPhoto
        src="/oido.jpg"
        caption="Peter Paul Rubens and Jan Brueghel the Elder, *The Sense of Hearing* (c. 1617–18)"
      />

      <SubstackFeed headerText={"Escritos"} linkText="Viajes interiores" limit={5} />
    </>
  );
}
