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
  const galleryDialogRef = useRef(null);
  const galleryTriggerRef = useRef(null);

  // Gallery accessibility and background scroll control
  useEffect(() => {
    if (!activeGallery) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      // Close gallery using Escape
      if (event.key === "Escape") {
        setActiveGallery(null);
        return;
      }

      // Manage keyboard focus inside the dialog
      if (event.key === "Tab") {
        const focusableElements =
          galleryDialogRef.current?.querySelectorAll(
            'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          );

        const focusable = Array.from(focusableElements || []);

        if (focusable.length === 0) {
          event.preventDefault();
          galleryDialogRef.current?.focus();
          return;
        }

        const firstElement = focusable[0];
        const lastElement = focusable[focusable.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === firstElement
        ) {
          event.preventDefault();
          lastElement.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === lastElement
        ) {
          event.preventDefault();
          firstElement.focus();
        }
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

        {/* SECTION HEADING */}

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

        {/* PRODUCTION CARDS */}

        <div className="productions-list">
          {productions.map((production, index) => (
            <article
              className={`production-card ${
                index % 2 !== 0 ? "production-reverse" : ""
              }`}
              key={production.number}
              aria-labelledby={`production-title-${production.number}`}
            >

              {/* FEATURED IMAGE */}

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
                    aria-haspopup="dialog"
                  >
                    View Gallery <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>

              {/* PRODUCTION INFORMATION */}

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

                {/* CONCEPT */}

                <h5>Concept</h5>

                <p className="production-description">
                  {production.concept}
                </p>

                {/* HIGHLIGHTS */}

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

                {/* ARTISTIC SIGNIFICANCE */}

                <h5>Artistic Significance</h5>

                <p className="production-significance">
                  {production.significance}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* CLOSING STATEMENT */}

        <div className="productions-footer">
          <span aria-hidden="true">✦</span>

          <p>
            Where tradition meets creativity, and every performance
            becomes a meaningful artistic journey.
          </p>

          <span aria-hidden="true">✦</span>
        </div>
      </div>

      {/* IMAGE GALLERY MODAL */}

      {activeGallery && (
        <div
          className="production-lightbox"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeGallery();
            }
          }}
        >
          <div
            ref={galleryDialogRef}
            className="production-lightbox-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="production-lightbox-title"
            tabIndex="-1"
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