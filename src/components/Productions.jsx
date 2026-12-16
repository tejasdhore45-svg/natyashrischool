import { useEffect, useRef, useState } from "react";
import "../styles/Productions.css";

const productions = [
  {
    number: "01",
    name: "NAVARATNAM",
    subtitle: "A Journey Through the Nine Sacred Gems",
    category: "A Classical Dance Production",

    images: Array.from(
      { length: 11 },
      (_, i) =>
        `/images/Production/navratnam/navratnam-${i + 1}.webp`
    ),

    concept:
      "Inspired by the symbolism, beauty and significance of the nine sacred gems, NAVARATNAM is a creative exploration that brings together the richness of Bharatanatyam through nine unique artistic expressions.",

    highlights: [
      "Conceptual creativity inspired by the nine sacred gems",
      "Nine unique artistic expressions",
      "Classical Bharatanatyam technique and vocabulary",
      "Abhinaya and expressive storytelling",
      "Individual artistic representation",
      "Creative musical compositions",
      "Thoughtful costume and visual presentation",
      "A blend of traditional and contemporary approaches",
      "Exploration of cultural symbolism and significance",
      "A celebration of artistic excellence",
    ],

    significance:
      "Through movement, music, rhythm and expression, NAVARATNAM celebrates the ability of traditional Bharatanatyam to communicate diverse ideas and artistic experiences.",
  },

  {
    number: "02",
    name: "HEART SUTRA",
    subtitle:
      "A Journey into Wisdom, Consciousness and the Nature of Existence",
    category: "A Philosophical Dance Production",

    images: Array.from(
      { length: 6 },
      (_, i) =>
        `/images/Production/heart_sutra/heart-sutra-${i + 1}.jpg`
    ),

    concept:
      "HEART SUTRA explores profound ideas of existence, Shunyata (emptiness), wisdom, compassion and the nature of reality. It presents a thoughtful artistic journey through the language of Bharatanatyam.",

    highlights: [
      "Philosophical foundation inspired by the Heart Sutra",
      "Exploration of the concept of Shunyata",
      "Spiritual storytelling through dance",
      "Movement as a medium of philosophical expression",
      "Abhinaya and inner emotional expression",
      "Innovative choreographic approaches",
      "Thoughtful musical and rhythmic design",
      "Visual storytelling and artistic presentation",
      "Connection between culture and philosophy",
      "A deeper and reflective audience experience",
      "Exploration of art beyond entertainment",
      "Collaborative artistic expression",
    ],

    significance:
      "HEART SUTRA presents dance as a medium of philosophical inquiry, spiritual exploration and universal human connection, inviting audiences to experience art beyond its physical form.",
  },
];

function Productions() {
  const [activeGallery, setActiveGallery] = useState(null);

  const closeButtonRef = useRef(null);
  const galleryTriggerRef = useRef(null);

  // Gallery keyboard accessibility and background scroll control
  useEffect(() => {
    if (!activeGallery) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveGallery(null);
      }

      // Keep keyboard focus inside the gallery dialog
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      document.body.style.overflow = previousOverflow;

      galleryTriggerRef.current?.focus();
    };
  }, [activeGallery]);

  const openGallery = (production, event) => {
    galleryTriggerRef.current = event.currentTarget;
    setActiveGallery(production);
  };

  const closeGallery = () => {
    setActiveGallery(null);
  };

  return (
    <section
      id="productions"
      className="productions-section"
      aria-labelledby="productions-title"
    >
      <div className="productions-container">

        {/* Section Heading */}

        <div className="section-heading productions-heading">
          <span className="section-eyebrow">
            Beyond the Classroom
          </span>

          <h2 id="productions-title">
            Performances & <span>Productions</span>
          </h2>

          <p>
            Celebrating the artistic possibilities of Bharatanatyam
            through creative concepts, meaningful storytelling and
            unforgettable stage experiences.
          </p>
        </div>

        {/* Production Cards */}

        <div className="productions-list">

          {productions.map((production, index) => (
            <article
              className={`production-card ${
                index % 2 !== 0 ? "production-reverse" : ""
              }`}
              key={production.number}
              aria-labelledby={`production-title-${production.number}`}
            >

              {/* Featured Image */}

              <div className="production-gallery">

                <img
                  src={production.images[0]}
                  alt={`${production.name} featured Bharatanatyam performance`}
                  className="production-featured-image"
                  loading="lazy"
                  decoding="async"
                />

                <div className="production-gallery-overlay">

                  <span>
                    {production.images.length} Photographs
                  </span>

                  <button
                    type="button"
                    onClick={(event) =>
                      openGallery(production, event)
                    }
                    aria-label={`View ${production.name} photo gallery`}
                  >
                    View Gallery <span aria-hidden="true">→</span>
                  </button>

                </div>
              </div>

              {/* Production Information */}

              <div className="production-content">

                <span className="production-category">
                  {production.category}
                </span>

                <span
                  className="production-number"
                  aria-hidden="true"
                >
                  {production.number}
                </span>

                <h3 id={`production-title-${production.number}`}>
                  {production.name}
                </h3>

                <h4>{production.subtitle}</h4>

                <div
                  className="production-divider"
                  aria-hidden="true"
                >
                  <span></span>
                  ✦
                  <span></span>
                </div>

                {/* Concept */}

                <h5>Concept</h5>

                <p className="production-description">
                  {production.concept}
                </p>

                {/* Highlights */}

                <h5>Production Highlights</h5>

                <ul className="production-highlights">

                  {production.highlights.map((highlight, i) => (
                    <li key={`${production.number}-${i}`}>
                      <span aria-hidden="true">✦</span>
                      <span className="production-highlight-text">
                        {highlight}
                      </span>
                    </li>
                  ))}

                </ul>

                {/* Artistic Significance */}

                <h5>Artistic Significance</h5>

                <p className="production-significance">
                  {production.significance}
                </p>

              </div>
            </article>
          ))}

        </div>

        {/* Closing Statement */}

        <div className="productions-footer">

          <span aria-hidden="true">✦</span>

          <p>
            Where tradition meets creativity, and every performance
            becomes a meaningful artistic journey.
          </p>

          <span aria-hidden="true">✦</span>

        </div>

      </div>

      {/* Image Gallery Modal */}

      {activeGallery && (

        <div
          className="production-lightbox"
          onClick={closeGallery}
        >

          <div
            className="production-lightbox-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="production-lightbox-title"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              ref={closeButtonRef}
              type="button"
              className="production-lightbox-close"
              onClick={closeGallery}
              aria-label="Close gallery"
            >
              ×
            </button>

            <span className="section-eyebrow">
              Production Gallery
            </span>

            <h3 id="production-lightbox-title">
              {activeGallery.name}
            </h3>

            <p className="production-lightbox-description">
              Explore moments from this artistic production.
            </p>

            <div className="production-lightbox-grid">

              {activeGallery.images.map((image, index) => (

                <img
                  key={image}
                  src={image}
                  alt={`${activeGallery.name} performance photograph ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                />

              ))}

            </div>

          </div>

        </div>

      )}

    </section>
  );
}

export default Productions;