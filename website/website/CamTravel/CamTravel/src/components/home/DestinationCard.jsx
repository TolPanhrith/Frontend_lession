
import { useNavigate } from "react-router-dom";
import "./DestinationCard.css";

// This component displays ONE destination. PopularPlaces reuses it for every item.
function DestinationCard({ destination }) {
  const navigate = useNavigate();

  const showDetail = (id) => {
    navigate(`/destination?id=${id}`);
  };

  return (
    <article className="destination-card">
      <div className="card-image-wrap">
        <img src={destination.image} alt={destination.name} />

        {destination.popular && <span className="popular-badge">Popular</span>}
      </div>

      <div className="card-body">
        <p className="card-location">📍 {destination.location}</p>

        <h3>{destination.name}</h3>

        <p>{destination.description}</p>

        <div className="card-buttons">
          <button
            onClick={() => showDetail(destination.id)}
            className="explore-button"
          >
            Explore More
          </button>

          <button
            onClick={() => showDetail(destination.id)}
            className="review-button"
          >
            Review
          </button>
        </div>
      </div>
    </article>
  );
}

export default DestinationCard;
