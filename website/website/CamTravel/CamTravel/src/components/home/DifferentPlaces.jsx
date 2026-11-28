import destinations from "../../data/destinations.js";
import "./DifferentPlaces.css";


function DifferentPlaces(){
    return (
      <section className="different-places" id="different-places">
        <div className="section-heading">
          <p className="section-kicker">EXPLORE THE KINGDOM</p>
          <h2>View Of Different Places</h2>
          <p>Every destination has its own story to tell.</p>
        </div>

        <div className="places-grid">
            {destinations.slice(9,12).map((place, index) => (
                <article className="place-card" key={place.id} style={{"--index" : index}}>
                    <img src={place.image} alt={place.name} />
                    <div className="place-overlay">
                        <h3>{place.name}</h3>
                        <p>{place.location}</p>
                        <span className="place-line"/>
                    </div>
                </article>
            ))}
        </div>
      </section>
    );
}

export default DifferentPlaces;
