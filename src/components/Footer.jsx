function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">

      {/* ========================================
          MAIN FOOTER
      ======================================== */}

      <div className="footer-container">

        {/* NATYASHRI BRAND */}

        <div className="footer-brand">

          <span className="footer-eyebrow">
            NatyaShri
          </span>

          <h2>
            School of Performing Arts
          </h2>

          <p className="footer-sanskrit">
            नृत्याधीनं जगत्सर्वम्
          </p>

          <p className="footer-description">
            Preserving tradition, nurturing artists and
            creating excellence through authentic
            Bharatanatyam education.
          </p>

        </div>


        {/* EXPLORE */}

        <nav className="footer-column" aria-label="Explore">

          <h3>Explore</h3>

          <a href="#about">About Us</a>
          <a href="#guru">Our Guru</a>
          <a href="#courses">Courses</a>
          <a href="#productions">Productions</a>
          <a href="#gallery">Gallery</a>
          <a href="#videos">Videos</a>
          <a href="#testimonials">Testimonials</a>

        </nav>


        {/* LEARNING & ADMISSIONS */}

        <nav className="footer-column" aria-label="Learning and Admissions">

          <h3>Learning & Admissions</h3>

          <a href="#faq">Frequently Asked Questions</a>
          <a href="#admission">Admission Enquiry</a>
          <a href="#locations">Our Locations</a>
          <a href="#contact">Contact Us</a>

        </nav>


        {/* CONTACT */}

        <div className="footer-column footer-contact">

          <h3>Connect With Us</h3>

          <a href="tel:+919172890424">
            +91 9172890424
          </a>

          <a href="mailto:natyashrischoolofdance@gmail.com">
            natyashrischoolofdance@gmail.com
          </a>

          <p>
            Solapur, Maharashtra, India
          </p>

          <a
            href="https://wa.me/919172890424"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-whatsapp"
          >
            WhatsApp Enquiry →
          </a>

        </div>

      </div>


      {/* ========================================
          SOCIAL MEDIA
      ======================================== */}

      <div className="footer-social">

        <div className="footer-social-heading">

          <span>Stay Connected</span>

          <h3>
            Follow the NatyaShri Journey
          </h3>

        </div>


        <div className="social-links">

          <a
            href="https://www.instagram.com/natyashri_veena/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit NatyaShri on Instagram"
          >
            Instagram
          </a>

          <a
            href="https://www.facebook.com/profile.php?id=100080369293172"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit NatyaShri on Facebook"
          >
            Facebook
          </a>

          <a
            href="https://www.youtube.com/@natyashrischoolofperformin8095"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit NatyaShri on YouTube"
          >
            YouTube
          </a>

        </div>

      </div>


      {/* ========================================
          COPYRIGHT & LEGAL
      ======================================== */}

      <div className="footer-bottom">

        <p>
          © {currentYear} NatyaShri School of Performing Arts.
          All rights reserved.
        </p>

        <p className="footer-tagline">
          Bharatanatyam · Tanjore Bani
        </p>

        <div className="footer-legal">

          <a href="#privacy">
            Privacy Policy
          </a>

          <a href="#terms">
            Terms & Conditions
          </a>

        </div>

      </div>


      {/* ========================================
          BSD FOUNDATION CREDIT
      ======================================== */}

      <div className="bsd-credit">

        <div
          className="bsd-credit-decoration"
          aria-hidden="true"
        >
          <span className="bsd-credit-line"></span>

          <span className="bsd-credit-diamond"></span>

          <span className="bsd-credit-line"></span>
        </div>


        <div className="bsd-credit-content">

          <span className="bsd-credit-label">
            Crafted by
          </span>

          <span className="bsd-credit-name">
            BSD <span>Foundation</span>
          </span>

        </div>

      </div>

    </footer>
  );
}

export default Footer;