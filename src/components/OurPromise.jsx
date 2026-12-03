import "../styles/OurPromise.css";

function OurPromise() {
  return (
    <section className="our-promise-section">
      <div className="our-promise-container">

        <span className="section-eyebrow">
          Our Commitment to Every Artist
        </span>

        <h2>
          More Than Dance. <span>A Lifelong Journey.</span>
        </h2>

        <div className="promise-divider">
          <span></span>
          ✦
          <span></span>
        </div>

        <p className="promise-main-text">
          We don't just teach dance – we nurture artists,
          build confidence, preserve tradition and create
          opportunities.
        </p>

        <p className="promise-description">
          From your first Adavu to your first stage performance,
          from the classroom to international cultural platforms,
          NatyaShri is committed to guiding every student
          throughout their artistic journey.
        </p>

        <div className="promise-values">

          <div className="promise-value">
            <span>01</span>
            <h3>Nurture Artists</h3>
            <p>Encouraging creativity and individual expression.</p>
          </div>

          <div className="promise-value">
            <span>02</span>
            <h3>Preserve Tradition</h3>
            <p>Keeping the timeless heritage of Bharatanatyam alive.</p>
          </div>

          <div className="promise-value">
            <span>03</span>
            <h3>Create Opportunities</h3>
            <p>Opening doors to performances and artistic growth.</p>
          </div>

        </div>

        <div className="promise-closing">
          <p>Come, learn, perform and grow with NatyaShri!</p>

          <a href="#admission">
            Begin Your Journey <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default OurPromise;