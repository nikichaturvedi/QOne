import FAQ from "./component/FAQ";
import Header from "./component/Header";
import HeroSection from "./component/HeroSection";
import HighlightsComponent from "./component/Highlights";
import StylishCard from "./component/QOne";
import HomeSlider from "./component/Slider";
import TechSpecs from "./component/TechSpace";



export default function Home() {
  return (
    <>
    <Header></Header>
    <HeroSection></HeroSection>
    <HomeSlider></HomeSlider>
    <TechSpecs></TechSpecs>
    <HighlightsComponent></HighlightsComponent>
    <StylishCard></StylishCard>
    <FAQ></FAQ>
    </>
  );
}
