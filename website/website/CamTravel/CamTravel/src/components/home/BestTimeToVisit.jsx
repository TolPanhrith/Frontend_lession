import "./BestTimeToVisit.css";


// Receive destination through props
function BestTimeToVisit({ destination }){
    return (
      <section className="best-time-section" id="best-time">
        <div className="best-time-card">
          <div className="best-time-image">
            <img src={destination.image} alt={destination.name} />
            <span className="best-time-badge">
              {destination.location},Cambodia
            </span>
          </div>

          <div className="best-time-content">
            <p className="section-kicker">{destination.name.toUpperCase()}</p>
            <h2>The Best Time to Visit {destination.name}</h2>
            <p className="best-time-text">{destination.description}</p>
            <p className="best-time-text">
              The best time to visit temples in Cambodia is from November to
              February. The weather is cooler and dry, making it comfortable to
              walk, climb temple steps, and explore for long hours without
              extreme heat.
            </p>

            <ul className="best-time-facts">
              <li>
                <strong>Nov – Feb</strong>
                <span>Cool, dry and comfortable</span>
              </li>
              <li>
                <strong>Early morning</strong>
                <span>Fewer crowds and softer light</span>
              </li>
            </ul>

            <a className="best-time-button" href="#popular-places">
              Explore More <span>→</span>
            </a>
          </div>
        </div>
      </section>
    );
}



export default BestTimeToVisit;
