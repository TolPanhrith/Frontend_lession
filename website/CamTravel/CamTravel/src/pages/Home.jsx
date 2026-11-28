import BestTimeToVisit from "../components/home/BestTimeToVisit";
import DifferentPlaces from "../components/home/DifferentPlaces.jsx";
import HeroSection from "../components/home/HeroSection";
import PopularPlaces from "../components/home/PopularPlaces";
import WhyCambodia from "../components/home/WhyCambodia";
import destinations from "../data/destinations.js";

function Home(){
  return (
    <>
      <HeroSection />
      <PopularPlaces />
      <WhyCambodia />
      <BestTimeToVisit destination={destinations[0]} />
      <DifferentPlaces/>
    </>
  );
}
export default Home;