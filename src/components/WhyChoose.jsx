import { useState } from "react";
import "../styles/WhyChoose.css";

const benefits = [
  {
    number: "01",
    title: "Flexible Learning",
    subtitle: "Learning that fits your lifestyle",
    items: [
      {
        title: "Online & Offline Learning",
        description:
          "Learn Bharatanatyam through online and offline classes, making quality dance education accessible in India and abroad.",
      },
      {
        title: "Combined Learning Opportunities",
        description:
          "Experience the benefits of different learning formats and opportunities to learn alongside fellow dancers.",
      },
      {
        title: "No Age Limit to Learn",
        description:
          "Whether a child, student or working professional, everyone passionate about dance is welcome.",
      },
    ],
  },
  {
    number: "02",
    title: "Complete Dance Education",
    subtitle: "Building strong artistic foundations",
    items: [
      {
        title: "Personal Attention & Individual Training",
        description:
          "Receive individual guidance and personal attention to improve technique, confidence and artistic expression.",
      },
      {
        title: "Complete Dance Education",
        description:
          "Learn practical dance, Abhinaya, Nattuvangam, Carnatic music basics, dance theory, Tala and notation.",
      },
      {
        title: "Recognised Certification Programmes",
        description:
          "Get opportunities to pursue recognised certifications through affiliated institutions and examination programmes.",
      },
    ],
  },
  {
    number: "03",
    title: "Artistic Development",
    subtitle: "Discover and develop your potential",
    items: [
      {
        title: "Professional Choreography Opportunities",
        description:
          "Explore creative choreography opportunities and develop your individual artistic identity.",
      },
      {
        title: "Exclusive Dance Productions",
        description:
          "Become part of specially conceptualised dance productions that celebrate creativity and classical tradition.",
      },
      {
        title: "Stage Exposure & Performance Training",
        description:
          "Build stage confidence and performance skills through practical training and live performance opportunities.",
      },
    ],
  },
  {
    number: "04",
    title: "Beyond the Classroom",
    subtitle: "Growing through artistic experiences",
    items: [
      {
        title: "Guest Workshops & Masterclasses",
        description:
          "Learn from experienced artists and explore different perspectives through special workshops and masterclasses.",
      },
      {
        title: "Learning Resources & Practice Support",
        description:
          "Access audio and video references and additional learning resources to support regular practice.",
      },
      {
        title: "National & International Cultural Exposure",
        description:
          "Discover opportunities to participate in cultural programmes and connect with artistic communities.",
      },
    ],
  },
];

function WhyChoose() {
  const [activeCard, setActiveCard] = useState(null);

  const handleCardClick = (number) => {
    setActiveCard((previous) =>
      previous === number ? null : number
    );
  };

  return (
    <section
      id="why-choose"
      className="why-choose"
      aria-labelledby="why-choose-title"
    >
      <div className="why-choose-container">

        {/* SECTION HEADING */}
        <div className="section-heading why-choose-heading">
          <span className="section-eyebrow">
            The NatyaShri Experience
          </span>

          <h2 id="why-choose-title">
            Why Choose <span>NatyaShri?</span>
          </h2>

          <p>
            More than dance classes, NatyaShri offers a journey
            of learning, artistic development and cultural
            exploration rooted in the timeless tradition of
            Bharatanatyam.
          </p>
        </div>

        {/* BENEFIT CATEGORIES */}
        <div className="why-choose-grid">
          {benefits.map((category) => (
            <article
              className={`why-category-card ${
                activeCard === category.number ? "touch-active" : ""
              }`}
              key={category.number}
              onClick={() => handleCardClick(category.number)}
            >

              {/* CATEGORY HEADER */}
              <div className="why-category-header">
                <span
                  className="why-category-number"
                  aria-hidden="true"
                >
                  {category.number}
                </span>

                <div className="why-category-heading-content">
                  <h3>{category.title}</h3>
                  <p>{category.subtitle}</p>
                </div>
              </div>

              {/* BENEFIT ITEMS */}
              <ul className="why-category-items">
                {category.items.map((item) => (
                  <li
                    className="why-benefit-item"
                    key={item.title}
                  >
                    <span
                      className="why-benefit-symbol"
                      aria-hidden="true"
                    >
                      ✦
                    </span>

                    <div className="why-benefit-content">
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* BOTTOM MESSAGE */}
        <div className="why-choose-bottom">
          <span aria-hidden="true">✦</span>

          <p>
            Tradition in every step. Excellence in every
            performance. Growth in every journey.
          </p>

          <span aria-hidden="true">✦</span>
        </div>

      </div>
    </section>
  );
}

export default WhyChoose;