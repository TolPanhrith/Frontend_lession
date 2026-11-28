import "./WhyCambodia.css";

// NEW: Import destination data
import destinations from "../../data/destinations.js";

function WhyCambodia() {
  return (
    <section className="why-cambodia" id="why-cambodia">
      <div className="section-heading">
        <h2>Why choose Cambodia?</h2>
      </div>

      <div className="reason-grid">
        {destinations.slice(4, 7).map((destination) => (
          <article className="reason-card" key={destination.id}>
            <img src={destination.image} alt={destination.name} />

            <div className="reason-body">
              <h3>{destination.name}</h3>

              <p>{destination.location}</p>

              <p>{destination.description}</p>

              {destination.popular && (
                <span className="popular-badge">Popular</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default WhyCambodia;
