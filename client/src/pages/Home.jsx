import Hero from "../components/Hero";
import Welcome from "../components/Welcome";
import Levels from "../components/Levels";
import WhySchool from "../components/WhySchool";

export default function Home() {
  return (
    <div>
      <Hero />
      <Welcome />
      <Levels />
      <WhySchool />
    </div>
  );
}