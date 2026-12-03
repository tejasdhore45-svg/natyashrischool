import { useState } from "react";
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

  return (
    <section
      id="guru-credentials"
      className="guru-credentials-section"
    >
      <div className="guru-credentials-container">

        {/* SECTION HEADING */}

        <div className="section-heading credentials-heading">

          <span className="section-eyebrow">
            Recognition & Excellence
          </span>

          <h2>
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

              <div className="credential-image-wrapper">

                <img
                  src={certificate.image}
                  alt={certificate.title}
                  className="credential-image"
                  loading="lazy"
                />

              </div>

              <div className="credential-content">

                <span className="credential-label">
                  CERTIFICATE {String(certificate.id).padStart(2, "0")}
                </span>

                <h3>{certificate.title}</h3>

                <h4>{certificate.subtitle}</h4>

                <p>{certificate.description}</p>

                <button
                  type="button"
                  className="credential-view-button"
                  onClick={() =>
                    setSelectedCertificate(certificate)
                  }
                >
                  View Certificate <span>↗</span>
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
          onClick={() => setSelectedCertificate(null)}
        >

          <div
            className="credential-lightbox-content"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCertificate.title}
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              className="credential-close-button"
              onClick={() => setSelectedCertificate(null)}
              aria-label="Close certificate"
            >
              ×
            </button>

            <img
              src={selectedCertificate.image}
              alt={selectedCertificate.title}
            />

          </div>

        </div>

      )}

    </section>
  );
}

export default GuruCredentials;