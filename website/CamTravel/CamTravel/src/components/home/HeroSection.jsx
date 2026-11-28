import { useState } from "react";
import "./HeroSection.css";

// Demo slide data. Replace these image URLs with your own local images later.
const slides = [
  {
    title: "Discover the beauty of Cambodia",
    description:
      "Explore amazing places, beautiful beaches, and unforgettable experiences.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85",
  },
  {
    title: "Find your tropical escape",
    description:
      "Relax beside clear blue water and enjoy the peaceful island atmosphere.",
    image:
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1800&q=85",
  },
  {
    title: "Explore history and culture",
    description:
      "Discover remarkable temples and the stories behind every destination.",
    image:
      "https://images.unsplash.com/photo-1604999333679-b86d54738315?auto=format&fit=crop&w=1800&q=85",
  },
];

function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = slides[activeSlide];

  function showNext() {
    setActiveSlide((activeSlide + 1) % slides.length);
  }

  function showPrevious() {
    setActiveSlide((activeSlide - 1 + slides.length) % slides.length);
  }

  return (
    <section
      className="hero-section"
      style={{
        backgroundImage: `linear-gradient(90deg, #062d36a8, #062d3620), url("${currentSlide.image}")`,
      }}
    >
      <div className="hero-content">
        <p className="eyebrow">YOUR JOURNEY STARTS HERE</p>
        <h1>{currentSlide.title}</h1>
        <p className="hero-description">{currentSlide.description}</p>
        <a className="primary-button" href="#popular-places">
          Explore places <span>→</span>
        </a>
      </div>

      <div className="hero-controls">
        <div className="slide-dots">
          {slides.map((slide, index) => (
            <button
              key={slide.title}
              className={index === activeSlide ? "dot active-dot" : "dot"}
              onClick={() => setActiveSlide(index)}
              aria-label={`Show slide ${index + 1}`}
            />
          ))}
        </div>
        <div className="slide-arrows">
          <span>
            {String(activeSlide + 1).padStart(2, "0")} /{" "}
            {String(slides.length).padStart(2, "0")}
          </span>
          <button onClick={showPrevious} aria-label="Previous slide">
            ‹
          </button>
          <button onClick={showNext} aria-label="Next slide">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
