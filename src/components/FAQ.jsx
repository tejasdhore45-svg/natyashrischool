import { useState } from "react";
import "../styles/FAQ.css";

const questions = [
  {
    question: "Can beginners learn Bharatanatyam without prior experience?",
    answer:
      "Absolutely! Beginners are welcome at NatyaShri. Training starts with the fundamentals and progresses step by step, helping students develop strong foundations in Bharatanatyam.",
  },
  {
    question: "Is there any age limit for joining NatyaShri?",
    answer:
      "There is no age limit to learn Bharatanatyam. Children, students, women and working professionals who are passionate about dance are welcome.",
  },
  {
    question: "Are online Bharatanatyam classes available?",
    answer:
      "Yes! NatyaShri offers both online and offline learning opportunities, making Bharatanatyam education accessible to students across India and abroad.",
  },
  {
    question: "Can working women and homemakers join the classes?",
    answer:
      "Certainly! NatyaShri welcomes working women and homemakers. Flexible batch timings help students balance their learning with personal and professional commitments.",
  },
  {
    question: "Will students receive recognised certificates?",
    answer:
      "Students have opportunities to pursue recognised certification programmes through affiliated institutions, subject to the respective examination requirements.",
  },
  {
    question: "Do students get opportunities to perform on stage?",
    answer:
      "Yes! Students get opportunities to participate in stage performances, competitions, festivals, cultural programmes and national and international productions.",
  },
  {
    question: "Are class recordings or practice materials provided?",
    answer:
      "Audio and video references and other learning resources are provided wherever applicable to support students' regular practice and learning.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleQuestion = (index) => {
    setActiveIndex((currentIndex) =>
      currentIndex === index ? null : index
    );
  };

  return (
    <section
      id="faq"
      className="faq-section"
      aria-labelledby="faq-title"
    >
      <div className="faq-container">

        {/* Section Heading */}

        <div className="section-heading faq-heading">

          <span className="section-eyebrow">
            Frequently Asked Questions
          </span>

          <h2 id="faq-title">
            Everything You <span>Need to Know</span>
          </h2>

          <p>
            Find answers to common questions about learning
            Bharatanatyam and joining NatyaShri.
          </p>

        </div>

        {/* FAQ Accordion */}

        <div className="faq-list">

          {questions.map((item, index) => {

            const isActive = activeIndex === index;

            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <article
                className={`faq-item ${
                  isActive ? "faq-item-active" : ""
                }`}
                key={item.question}
              >

                <button
                  type="button"
                  id={questionId}
                  className="faq-question"
                  onClick={() => toggleQuestion(index)}
                  aria-expanded={isActive}
                  aria-controls={answerId}
                >

                  <span
                    className="faq-number"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="faq-question-text">
                    {item.question}
                  </span>

                  <span
                    className="faq-icon"
                    aria-hidden="true"
                  >
                    {isActive ? "−" : "+"}
                  </span>

                </button>

                <div
                  id={answerId}
                  className="faq-answer"
                  role="region"
                  aria-labelledby={questionId}
                  hidden={!isActive}
                >
                  <p>{item.answer}</p>
                </div>

              </article>
            );
          })}

        </div>

        {/* Closing Message */}

        <div className="faq-footer">

          <p>
            Still have questions? We'd love to hear from you.
          </p>

          <a href="#contact">
            Contact Us <span aria-hidden="true">→</span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default FAQ;