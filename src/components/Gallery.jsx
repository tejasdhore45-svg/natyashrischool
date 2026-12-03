import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(8);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const galleryActionsRef = useRef(null);
  const previousTopRef = useRef(null);
  const shouldAdjustScrollRef = useRef(false);

  const galleryItems = [

    // ==========================================
    // PERFORMANCES
    // ==========================================

    {
      image: "/images/Performance1.webp",
      category: "Performances",
      title: "Classical Performance"
    },
    {
      image: "/images/Performance2.webp",
      category: "Performances",
      title: "Stage Performance"
    },
    {
      image: "/images/Performance3.webp",
      category: "Performances",
      title: "Student Performance"
    },
    {
      image: "/images/Performance4.webp",
      category: "Performances",
      title: "Student Performance"
    },

    // ==========================================
    // STUDENTS
    // ==========================================

    {
      image: "/images/gallery-1.jpg",
      category: "Students",
      title: "NatyaShri Student"
    },
    {
      image: "/images/gallery-2.jpg",
      category: "Students",
      title: "NatyaShri Student"
    },
    {
      image: "/images/gallery-5.jpg",
      category: "Students",
      title: "NatyaShri Student"
    },
    {
      image: "/images/gallery-9.jpg",
      category: "Students",
      title: "NatyaShri Student"
    },

    // ==========================================
    // GURU
    // ==========================================

    {
      image: "/images/guru-section1.jpg",
      category: "Guru",
      title: "Guru"
    },
    {
      image: "/images/guru-section2.jpg",
      category: "Guru",
      title: "Guru"
    },
    {
      image: "/images/guru-section3.jpg",
      category: "Guru",
      title: "Guru"
    },
    {
      image: "/images/guru-section4.jpg",
      category: "Guru",
      title: "Guru"
    },
    {
      image: "/images/guru-section5.jpg",
      category: "Guru",
      title: "Guru"
    },
    {
      image: "/images/guru-section6.jpg",
      category: "Guru",
      title: "Guru"
    },
    {
      image: "/images/guru-section7.jpg",
      category: "Guru",
      title: "Guru"
    },
    {
      image: "/images/guru-section8.jpg",
      category: "Guru",
      title: "Guru"
    },

    // ==========================================
    // WORKSHOPS
    // ==========================================

    {
      image: "/images/Workshop1.webp",
      category: "Workshops",
      title: "Bharatanatyam Workshop"
    },
    {
      image: "/images/workshop2.jpg",
      category: "Workshops",
      title: "Bharatanatyam Workshop"
    },
    {
      image: "/images/Workshop3.webp",
      category: "Workshops",
      title: "Bharatanatyam Workshop"
    },
    {
      image: "/images/Workshop4.webp",
      category: "Workshops",
      title: "Bharatanatyam Workshop"
    },
    {
      image: "/images/Workshop5.webp",
      category: "Workshops",
      title: "Bharatanatyam Workshop"
    },
    {
      image: "/images/Workshop6.webp",
      category: "Workshops",
      title: "Bharatanatyam Workshop"
    },
    {
      image: "/images/Workshop7.webp",
      category: "Workshops",
      title: "Bharatanatyam Workshop"
    },
    {
      image: "/images/Workshop8.webp",
      category: "Workshops",
      title: "Bharatanatyam Workshop"
    },
    {
      image: "/images/Workshop9.webp",
      category: "Workshops",
      title: "Bharatanatyam Workshop"
    },
    {
      image: "/images/Workshop10.webp",
      category: "Workshops",
      title: "Bharatanatyam Workshop"
    },
    {
      image: "/images/Workshop11.webp",
      category: "Workshops",
      title: "Bharatanatyam Workshop"
    },
    {
      image: "/images/workshop12.jpg",
      category: "Workshops",
      title: "Bharatanatyam Workshop"
    },

    // ==========================================
    // CLASSES
    // ==========================================

    {
      image: "/images/classes1.jpg",
      category: "Classes",
      title: "Bharatanatyam Class"
    },
    {
      video: "/images/classes2.mp4",
      category: "Classes",
      title: "Bharatanatyam Training"
    },
    {
      video: "/images/classes3.mp4",
      category: "Classes",
      title: "Classical Dance Practice"
    },
    {
      video: "/images/classes5.mp4",
      category: "Classes",
      title: "Dance Learning Session"
    },

    // ==========================================
    // EVENTS
    // ==========================================

    ...Array.from({ length: 11 }, (_, i) => ({
      image: `/images/International_Level_Event-${i + 1}.jpg.jpeg`,
      category: "Events",
      title: "International Level Event"
    })),

    ...Array.from({ length: 4 }, (_, i) => ({
      image: `/images/National_Level_Event-${i + 1}.jpg.jpeg`,
      category: "Events",
      title: "National Level Event"
    })),

    {
      image: "/images/Nrutyosava_Event.jpg.jpeg",
      category: "Events",
      title: "Nrutyosava Event"
    }

  ];

  // Gallery categories
  const categories = [
    "All",
    "Classes",
    "Performances",
    "Students",
    "Guru",
    "Workshops",
    "Events"
  ];

  // Filter items whenever the selected category changes.
  const filteredItems = useMemo(
    () =>
      activeCategory === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const visibleItems = filteredItems.slice(0, visibleCount);

  // Only images are opened in the lightbox. Videos keep their native controls.
  const lightboxItems = useMemo(
    () => filteredItems.filter((item) => item.image),
    [filteredItems]
  );

  const activeLightboxItem =
    lightboxIndex === null ? null : lightboxItems[lightboxIndex];

  // Keep the gallery controls at the same screen position after Show Less.
  useLayoutEffect(() => {
    if (!shouldAdjustScrollRef.current) return;

    const actionsElement = galleryActionsRef.current;

    if (actionsElement && previousTopRef.current !== null) {
      const newTop = actionsElement.getBoundingClientRect().top;
      const difference = newTop - previousTopRef.current;

      window.scrollBy({ top: difference, behavior: "instant" });
    }

    shouldAdjustScrollRef.current = false;
    previousTopRef.current = null;
  }, [visibleCount]);

  // Keyboard controls for the image lightbox.
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((current) =>
          current === null ? null : (current + 1) % lightboxItems.length
        );
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((current) =>
          current === null
            ? null
            : (current - 1 + lightboxItems.length) % lightboxItems.length
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, lightboxItems.length]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setVisibleCount(8);
    setLightboxIndex(null);
    shouldAdjustScrollRef.current = false;
  };

  const handleShowLess = () => {
    if (!galleryActionsRef.current) return;

    previousTopRef.current =
      galleryActionsRef.current.getBoundingClientRect().top;

    shouldAdjustScrollRef.current = true;
    setVisibleCount((current) => Math.max(8, current - 8));
  };

  const handleViewMore = () => {
    setVisibleCount((current) =>
      Math.min(current + 8, filteredItems.length)
    );
  };

  const openLightbox = (item) => {
    const index = lightboxItems.findIndex(
      (lightboxItem) => lightboxItem.image === item.image
    );

    if (index !== -1) setLightboxIndex(index);
  };

  const showPreviousImage = (event) => {
    event.stopPropagation();
    setLightboxIndex((current) =>
      (current - 1 + lightboxItems.length) % lightboxItems.length
    );
  };

  const showNextImage = (event) => {
    event.stopPropagation();
    setLightboxIndex((current) => (current + 1) % lightboxItems.length);
  };

  return (
    <section className="gallery" id="gallery">
      <div className="gallery-container">
        {/* SECTION HEADING */}
        <div className="section-heading">
          <p className="section-eyebrow">Moments of NatyaShri</p>
          <h2>Gallery</h2>
          <div className="section-line"></div>
          <p className="gallery-intro">
            A glimpse into the learning, performances, workshops and artistic
            journey of NatyaShri.
          </p>
        </div>

        {/* FEATURED DIVINE IMAGE */}
        <div className="gallery-featured">
          <img
            src="/images/Shri_Natraja.png"
            alt="Lord Nataraja, the divine inspiration of classical dance"
            loading="lazy"
          />
          <div className="gallery-featured-overlay">
            <span>Divine Inspiration</span>
            <h3>The Spirit of Natya</h3>
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="gallery-categories" aria-label="Filter gallery by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={activeCategory === category ? "active" : ""}
              onClick={() => handleCategoryChange(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        {/* GALLERY GRID */}
        <div className="gallery-grid" aria-live="polite">
          {visibleItems.map((item, index) => (
            <article
              className="gallery-item"
              key={`${item.category}-${item.image || item.video}`}
            >
              {item.video ? (
                <video
                  controls
                  playsInline
                  preload="metadata"
                  className="gallery-video"
                  aria-label={item.title}
                >
                  <source src={item.video} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
              ) : (
                <button
                  type="button"
                  className="gallery-image-button"
                  onClick={() => openLightbox(item)}
                  aria-label={`View ${item.title || item.category} image`}
                >
                  <img
                    src={item.image}
                    alt={item.title || item.category}
                    loading={index < 4 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </button>
              )}

              <div className="gallery-overlay">
                <div className="gallery-content">
                  <span>{item.category}</span>
                  <h3>{item.title || item.category}</h3>
                  <div className="gallery-line"></div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* RESULT COUNT */}
        <p className="gallery-count" aria-live="polite">
          Showing {visibleItems.length} of {filteredItems.length} moments
        </p>

        {/* PROGRESSIVE VIEW MORE / SHOW LESS */}
        {filteredItems.length > 8 && (
          <div className="gallery-actions" ref={galleryActionsRef}>
            {visibleCount < filteredItems.length && (
              <button
                type="button"
                className="gallery-more-btn"
                onClick={handleViewMore}
              >
                View More <span aria-hidden="true">＋</span>
              </button>
            )}

            {visibleCount > 8 && (
              <button
                type="button"
                className="gallery-more-btn"
                onClick={handleShowLess}
              >
                Show Less <span aria-hidden="true">−</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* IMAGE LIGHTBOX */}
      {activeLightboxItem && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image preview"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            className="gallery-lightbox-close"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close image preview"
          >
            ×
          </button>

          {lightboxItems.length > 1 && (
            <button
              type="button"
              className="gallery-lightbox-arrow gallery-lightbox-prev"
              onClick={showPreviousImage}
              aria-label="Previous image"
            >
              ‹
            </button>
          )}

          <figure
            className="gallery-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={activeLightboxItem.image}
              alt={activeLightboxItem.title || activeLightboxItem.category}
            />
            <figcaption>
              <span>{activeLightboxItem.category}</span>
              {activeLightboxItem.title}
              <small>
                {lightboxIndex + 1} / {lightboxItems.length}
              </small>
            </figcaption>
          </figure>

          {lightboxItems.length > 1 && (
            <button
              type="button"
              className="gallery-lightbox-arrow gallery-lightbox-next"
              onClick={showNextImage}
              aria-label="Next image"
            >
              ›
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default Gallery;
