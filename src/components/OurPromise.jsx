import "../styles/OurPromise.css";

function OurPromise() {
  return (
    <section
      className="our-promise-section"
      aria-labelledby="our-promise-title"
    >
      <div className="our-promise-container">

        <span className="section-eyebrow">
          Our Commitment to Every Artist
        </span>

        <h2 id="our-promise-title">
          More Than Dance. <span>A Lifelong Journey.</span>
        </h2>

        <div className="promise-divider" aria-hidden="true">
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

          <article className="promise-value">
            <span className="promise-number" aria-hidden="true">01</span>
            <h3>Nurture Artists</h3>
            <p>
              Encouraging creativity and individual expression.
            </p>
          </article>

          <article className="promise-value">
            <span className="promise-number" aria-hidden="true">02</span>
            <h3>Preserve Tradition</h3>
            <p>
              Keeping the timeless heritage of Bharatanatyam alive.
            </p>
          </article>

          <article className="promise-value">
            <span className="promise-number" aria-hidden="true">03</span>
            <h3>Create Opportunities</h3>
            <p>
              Opening doors to performances and artistic growth.
            </p>
          </article>

        </div>

        <div className="promise-closing">
          <p>Come, learn, perform and grow with NatyaShri!</p>

          <a href="#admission" aria-label="Begin your journey with NatyaShri">
            Begin Your Journey
            <span aria-hidden="true">→</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default OurPromise;