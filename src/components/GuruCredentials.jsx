import { useEffect, useRef, useState } from "react";
import "../styles/GuruCredentials.css";

const certificates = [
  {
    id: 1,
    image: "/images/certificate1.jpg",
    title: "CID Membership Confirmation",
    subtitle: "International Dance Council – 2020",
    description:
      "Membership recognition awarded to Guru Veenashri Nimbargi by the International Dance Council (CID).",
  },
  {
    id: 2,
    image: "/images/certificate2.jpg",
    title: "Bharatanatyam – Level 8",
    subtitle: "International Certification",
    description:
      "Recognition of 150 hours of Bharatanatyam training completed through Medhakshretha School of Arts and Dance.",
  },
];

function GuruCredentials() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const closeButtonRef = useRef(null);
  const triggerButtonRef = useRef(null);

  // LIGHTBOX KEYBOARD & SCROLL MANAGEMENT

  useEffect(() => {
    if (!selectedCertificate) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    // Focus close button when lightbox opens
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
      }

      // Keep keyboard focus inside the dialog
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      document.body.style.overflow = previousOverflow;

      // Return focus to the button that opened the certificate
      triggerButtonRef.current?.focus();
    };
  }, [selectedCertificate]);


  // OPEN CERTIFICATE

  const openCertificate = (certificate, event) => {
    triggerButtonRef.current = event.currentTarget;

    setSelectedCertificate(certificate);
  };


  // CLOSE CERTIFICATE

  const closeCertificate = () => {
    setSelectedCertificate(null);
  };


  return (
    <section
      id="guru-credentials"
      className="guru-credentials-section"
      aria-labelledby="credentials-title"
    >

      <div className="guru-credentials-container">

        {/* SECTION HEADING */}

        <div className="section-heading credentials-heading">

          <span className="section-eyebrow">
            Recognition & Excellence
          </span>

          <h2 id="credentials-title">
            Guru's <span>Recognitions & Credentials</span>
          </h2>

          <p>
            Celebrating the professional recognition and
            artistic qualifications of our Guru, reflecting
            a commitment to the heritage and excellence
            of Bharatanatyam.
          </p>

        </div>


        {/* CERTIFICATE CARDS */}

        <div className="credentials-grid">

          {certificates.map((certificate) => (

            <article
              className="credential-card"
              key={certificate.id}
            >

              {/* CERTIFICATE IMAGE */}

              <div className="credential-image-wrapper">

                <img
                  src={certificate.image}
                  alt={certificate.title}
                  className="credential-image"
                  loading="lazy"
                />

                <span
                  className="credential-image-overlay"
                  aria-hidden="true"
                ></span>

              </div>


              {/* CERTIFICATE INFORMATION */}

              <div className="credential-content">

                <span className="credential-label">
                  CERTIFICATE {String(certificate.id).padStart(2, "0")}
                </span>

                <h3>{certificate.title}</h3>

                <h4>{certificate.subtitle}</h4>

                <p>{certificate.description}</p>


                {/* VIEW CERTIFICATE BUTTON */}

                <button
                  type="button"
                  className="credential-view-button"
                  onClick={(event) =>
                    openCertificate(certificate, event)
                  }
                  aria-label={`View ${certificate.title}`}
                >

                  <span>View Certificate</span>

                  <span
                    className="credential-button-arrow"
                    aria-hidden="true"
                  >
                    ↗
                  </span>

                </button>

              </div>

            </article>

          ))}

        </div>

      </div>


      {/* CERTIFICATE LIGHTBOX */}

      {selectedCertificate && (

        <div
          className="credential-lightbox"
          onClick={closeCertificate}
        >

          <div
            className="credential-lightbox-content"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCertificate.title}
            onClick={(event) => event.stopPropagation()}
          >

            {/* CLOSE BUTTON */}

            <button
              ref={closeButtonRef}
              type="button"
              className="credential-close-button"
              onClick={closeCertificate}
              aria-label="Close certificate"
            >
              ×
            </button>


            {/* FULL CERTIFICATE IMAGE */}

            <img
              src={selectedCertificate.image}
              alt={selectedCertificate.title}
              className="credential-lightbox-image"
            />

          </div>

        </div>

      )}

    </section>
  );
}

export default GuruCredentials;