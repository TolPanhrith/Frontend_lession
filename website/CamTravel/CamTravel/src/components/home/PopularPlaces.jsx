import DestinationCard from "./DestinationCard.jsx";
import destinations from "../../data/destinations.js";
import "./PopularPlaces.css";

function PopularPlaces() {
  return (
    <section className="popular-section" id="popular-places">
      <div className="section-heading">
        <p className="section-kicker">PLACES YOU WILL LOVE</p>
        <h2>Popular places</h2>
        <p>Find inspiration for your next adventure in Cambodia.</p>
      </div>

      <div className="destination-grid">
        {destinations.slice(0,3).map((place) => (
          <DestinationCard key={place.id} destination={place} />
        ))}
      </div>
    </section>
  );
}

export default PopularPlaces;
