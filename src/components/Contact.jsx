function Contact() {
  const phoneNumber = "+919172890424";
  const whatsappNumber = phoneNumber.replace(/\D/g, "");

  const whatsappMessage = encodeURIComponent(
    "Hello NatyaShri, I would like to enquire about Bharatanatyam classes."
  );

  const feeMessage = encodeURIComponent(
    "Hello NatyaShri, I would like to know the current fee structure."
  );

  return (
    <section
      className="contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-container">

        {/* SECTION HEADING */}

        <div className="section-heading">

          <p className="section-eyebrow">
            Begin Your Journey
          </p>

          <h2 id="contact-title">
            Contact NatyaShri
          </h2>

          <div
            className="section-line"
            aria-hidden="true"
          ></div>

          <p className="contact-intro">
            Have questions about courses, batches, admissions
            or fees? Connect with NatyaShri directly.
          </p>

        </div>


        {/* CONTACT GRID */}

        <div className="contact-grid">

          {/* PHONE */}

          <article className="contact-item">

            <span className="contact-label">
              Phone
            </span>

            <a
              href={`tel:${phoneNumber}`}
              aria-label="Call NatyaShri at +91 9172890424"
            >
              +91 9172890424
            </a>

          </article>


          {/* WHATSAPP */}

          <article className="contact-item">

            <span className="contact-label">
              WhatsApp
            </span>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with NatyaShri on WhatsApp"
            >
              Chat with NatyaShri

              <span
                className="contact-link-arrow"
                aria-hidden="true"
              >
                →
              </span>

            </a>

          </article>


          {/* EMAIL */}

          <article className="contact-item">

            <span className="contact-label">
              Email
            </span>

            <a
              href="mailto:natyashrischoolofdance@gmail.com"
              aria-label="Email NatyaShri"
            >
              natyashrischoolofdance@gmail.com
            </a>

          </article>


          {/* FEE DETAILS */}

          <article className="contact-item">

            <span className="contact-label">
              Fee Details
            </span>

            <p>
              Contact NatyaShri for the current fee structure.
            </p>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${feeMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-fee-link"
              aria-label="Get current fee details from NatyaShri on WhatsApp"
            >
              Get Fee Details on WhatsApp

              <span aria-hidden="true">
                →
              </span>

            </a>

          </article>

        </div>


        {/* ADMISSION CTA */}

        <div className="contact-cta">

          <div className="contact-cta-content">

            <span>
              Ready to begin?
            </span>

            <h3>
              Enquire about admission.
            </h3>

          </div>

          <a
            href="#admission"
            className="contact-cta-button"
          >
            Enquire for Admission

            <span aria-hidden="true">
              →
            </span>

          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;