import "../styles/VisionMission.css";

const missionPoints = [
  {
    number: "01",
    title: "Preserve Tradition",
    description:
      "Upholding the authenticity and richness of the traditional Tanjavore Bani of Bharatanatyam.",
  },
  {
    number: "02",
    title: "Quality Education",
    description:
      "Providing systematic and structured Bharatanatyam training from beginner to advanced levels.",
  },
  {
    number: "03",
    title: "Inclusive Learning",
    description:
      "Welcoming children, women, working professionals and learners of all ages.",
  },
  {
    number: "04",
    title: "Holistic Development",
    description:
      "Developing dancers through practical dance, Abhinaya, theory, Nattuvangam and stage performances.",
  },
  {
    number: "05",
    title: "Recognised Certification",
    description:
      "Providing opportunities to pursue recognised certification through affiliated institutions and examination programmes.",
  },
  {
    number: "06",
    title: "Encourage Excellence",
    description:
      "Inspiring artistic growth through workshops, performances, competitions and cultural events.",
  },
  {
    number: "07",
    title: "Build Confidence",
    description:
      "Nurturing self-confidence, creativity, discipline and artistic expression in every learner.",
  },
];

function VisionMission() {
  return (
    <section
      id="about"
      className="vision-mission"
      aria-labelledby="vision-section-title"
    >

      <div className="vision-mission-container">

        {/* SECTION INTRODUCTION */}

        <div className="section-heading vision-section-heading">

          <span className="section-eyebrow">
            Our Identity & Values
          </span>

          <h2 id="vision-section-title">
            The Spirit Behind <span>NatyaShri</span>
          </h2>

          <p>
            Rooted in tradition and guided by artistic excellence,
            we believe in nurturing the beauty, discipline and
            spiritual essence of Bharatanatyam.
          </p>

        </div>


        {/* VISION */}

        <article className="vision-card">

          <div className="vision-card-content">

            <span className="vision-label">
              01 — Our Vision
            </span>

            <h3>
              Preserving Tradition.
              <br />
              Inspiring Generations.
            </h3>

            <p>
              To preserve, promote and propagate the divine art
              of Bharatanatyam while nurturing confident,
              creative and culturally rooted dancers.
            </p>

            <p>
              We aspire to make the rich heritage of Indian
              classical dance accessible to everyone and carry
              the beauty of Bharatanatyam to audiences across
              the world.
            </p>

          </div>

          <div
            className="vision-card-decoration"
            aria-hidden="true"
          >

            <span className="vision-decoration-symbol">
              नृत्यम्
            </span>

            <span className="vision-decoration-line"></span>

            <span className="vision-decoration-caption">
              The Art of Expression
            </span>

          </div>

        </article>


        {/* MISSION */}

        <div className="mission-section">

          <div className="mission-heading">

            <div>

              <span className="vision-label">
                02 — Our Mission
              </span>

              <h3>
                Our Commitment to <span>Excellence</span>
              </h3>

            </div>

            <p>
              To provide quality Bharatanatyam education through
              traditional values, systematic training and
              innovative learning methods.
            </p>

          </div>


          <div className="mission-grid">

            {missionPoints.map((point) => (

              <article
                className="mission-card"
                key={point.number}
              >

                <span className="mission-number">
                  {point.number}
                </span>

                <h4>{point.title}</h4>

                <p>{point.description}</p>

              </article>

            ))}

          </div>

        </div>


        {/* PHILOSOPHY */}

        <article className="philosophy-card">

          <span className="philosophy-label">
            03 — Our Philosophy
          </span>

          <div
            className="philosophy-ornament"
            aria-hidden="true"
          >
            ✦
          </div>

          <h3 className="philosophy-sanskrit">
            नृत्याधीनं जगत्सर्वम्
          </h3>

          <p className="philosophy-meaning">
            "The entire universe is sustained by the essence of dance."
          </p>

          <span
            className="philosophy-divider"
            aria-hidden="true"
          ></span>

          <p className="philosophy-description">
            We believe dance is more than movement. It is a
            discipline, a devotion, a medium of expression and
            a journey of self-discovery. Through Bharatanatyam,
            we celebrate the spiritual depth, artistic beauty
            and timeless wisdom of Indian classical dance.
          </p>

        </article>

      </div>

    </section>
  );
}

export default VisionMission;