import { useState } from "react";
import "../styles/Productions.css";

const productions = [
  {
    number: "01",
    name: "NAVARATNAM",
    subtitle: "A Journey Through the Nine Sacred Gems",
    category: "A Classical Dance Production",

    // All 11 NAVARATNAM images use WebP format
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

  return (
    <section id="productions" className="productions-section">
      <div className="productions-container">

        {/* Section Heading */}

        <div className="section-heading productions-heading">
          <span className="section-eyebrow">
            Beyond the Classroom
          </span>

          <h2>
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
            >

              {/* Featured Image */}

              <div className="production-gallery">
                <img
                  src={production.images[0]}
                  alt={`${production.name} featured performance`}
                  className="production-featured-image"
                />

                <div className="production-gallery-overlay">
                  <span>
                    {production.images.length} Photographs
                  </span>

                  <button
                    type="button"
                    onClick={() => setActiveGallery(production)}
                  >
                    View Gallery →
                  </button>
                </div>
              </div>

              {/* Production Information */}

              <div className="production-content">
                <span className="production-category">
                  {production.category}
                </span>

                <span className="production-number">
                  {production.number}
                </span>

                <h3>{production.name}</h3>

                <h4>{production.subtitle}</h4>

                <div className="production-divider">
                  <span></span>
                  ✦
                  <span></span>
                </div>

                <h5>Concept</h5>

                <p className="production-description">
                  {production.concept}
                </p>

                <h5>Production Highlights</h5>

                <ul className="production-highlights">
                  {production.highlights.map((highlight, i) => (
                    <li key={i}>
                      <span>✦</span>
                      {highlight}
                    </li>
                  ))}
                </ul>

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
          <span>✦</span>

          <p>
            Where tradition meets creativity, and every performance
            becomes a meaningful artistic journey.
          </p>

          <span>✦</span>
        </div>

      </div>

      {/* Image Gallery Modal */}

      {activeGallery && (
        <div
          className="production-lightbox"
          onClick={() => setActiveGallery(null)}
        >
          <div
            className="production-lightbox-content"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeGallery.name} photo gallery`}
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              className="production-lightbox-close"
              onClick={() => setActiveGallery(null)}
              aria-label="Close gallery"
            >
              ×
            </button>

            <span className="section-eyebrow">
              Production Gallery
            </span>

            <h3>{activeGallery.name}</h3>

            <div className="production-lightbox-grid">
              {activeGallery.images.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt={`${activeGallery.name} performance ${index + 1}`}
                  loading="lazy"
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