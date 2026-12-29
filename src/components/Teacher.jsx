import React from "react";
import "./Teacher.css";

const Teacher = () => {
    return (
        <section
            className="teacher"
            id="teachers"
            aria-labelledby="teacher-title"
        >
            <div className="teacher-container">

                {/* SECTION HEADING */}
                <div className="teacher-heading">

                    <span className="teacher-eyebrow">
                        OUR FACULTY
                    </span>

                    <h2 id="teacher-title">
                        Meet Our <span>Teacher</span>
                    </h2>

                    <div className="teacher-heading-line">
                        <span></span>
                        <i></i>
                        <span></span>
                    </div>

                    <p>
                        Dedicated guidance and passionate teaching
                        help nurture the next generation of classical
                        dancers.
                    </p>

                </div>


                {/* TEACHER PROFILE */}
                <div className="teacher-grid">

                    {/* TEACHER IMAGE */}
                    <div className="teacher-image-wrapper">

                        <div className="teacher-image-frame">

                            <img
                                src="/images/darshana_kirangi.png"
                                alt="Darshana Kirangi, Bharatanatyam Instructor at NatyaShri School of Performing Arts"
                                className="teacher-image"
                                loading="lazy"
                                decoding="async"
                            />

                        </div>

                        <div className="teacher-image-caption">
                            <span className="teacher-caption-line"></span>

                            <p>
                                Passion for Dance. Dedication to Teaching.
                            </p>

                            <span className="teacher-caption-line"></span>
                        </div>

                    </div>


                    {/* TEACHER CONTENT */}
                    <div className="teacher-content">

                        <span className="teacher-subtitle">
                            BHARATANATYAM INSTRUCTOR
                        </span>

                        <h3>
                            Darshana <span>Kirangi</span>
                        </h3>

                        <div className="teacher-qualification">

                            <span className="qualification-dot"></span>

                            <p>
                                Visharad Qualified Instructor
                            </p>

                        </div>


                        {/* INTRODUCTION */}
                        <div className="teacher-description">

                            <p>
                                Darshana Kirangi is a passionate
                                Bharatanatyam artist and Visharad-qualified
                                instructor at NatyaShri School of Performing
                                Arts. Alongside her dedication to classical
                                dance, she serves as a full-time School
                                Principal.
                            </p>

                            <p>
                                Combining her experience in education
                                with her passion for Bharatanatyam, she
                                is dedicated to nurturing young talents,
                                building strong classical foundations,
                                and inspiring students to appreciate the
                                beauty and richness of Indian classical
                                dance.
                            </p>

                        </div>


                        {/* PROFESSIONAL HIGHLIGHTS */}
                        <div className="teacher-highlights">

                            <div className="teacher-highlight">

                                <span className="highlight-icon">
                                    ✦
                                </span>

                                <div>
                                    <h4>Visharad Qualified</h4>

                                    <p>
                                        Trained in classical dance
                                    </p>
                                </div>

                            </div>


                            <div className="teacher-highlight">

                                <span className="highlight-icon">
                                    ✦
                                </span>

                                <div>
                                    <h4>Educational Experience</h4>

                                    <p>
                                        Full-time School Principal
                                    </p>
                                </div>

                            </div>

                        </div>


                        {/* CALL TO ACTION */}
                        <a
                            href="#admission"
                            className="teacher-button"
                            aria-label="Enquire about Bharatanatyam classes"
                        >
                            <span>Begin Your Dance Journey</span>

                            <span className="teacher-button-arrow">
                                →
                            </span>
                        </a>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default Teacher;