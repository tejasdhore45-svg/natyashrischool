import { useState } from "react";
/* ========================================
   VIDEO CARD COMPONENT
======================================== */

function VideoCard({ video }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbnail, setThumbnail] = useState(
    `https://img.youtube.com/vi/${video.videoId}/maxresdefault.jpg`
  );

  return (
    <article className="video-card">

      <div className="video-wrapper">

        {!isPlaying ? (

          /* VIDEO THUMBNAIL */

          <button
            className="video-thumbnail"
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play ${video.title}`}
          >

            <img
              src={thumbnail}
              alt={`${video.title} video thumbnail`}
              loading="lazy"
              decoding="async"
              onError={() => {
                if (!thumbnail.includes("hqdefault")) {
                  setThumbnail(
                    `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`
                  );
                }
              }}
            />

            <span className="video-play-button" aria-hidden="true">
              <span>▶</span>
            </span>

          </button>

        ) : (

          /* YOUTUBE PLAYER */

          <iframe
            src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&playsinline=1&rel=0`}
            title={video.title}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>

        )}

      </div>

      {/* VIDEO INFORMATION */}

      <div className="video-info">

        <span className="video-category">
          {video.category}
        </span>

        <h3>{video.title}</h3>

      </div>

    </article>
  );
}


/* ========================================
   MAIN VIDEO SECTION
======================================== */

function Videos() {

  const videos = [
    {
      title: "Katanakutuhala Tillana",
      category: "Performance",
      videoId: "LohtSgVL04I",
    },
    {
      title: "Performance | Nawinashree",
      category: "Performance",
      videoId: "DomwRdsi6Eo",
    },
    {
      title: "Bharatanatyam Workshop",
      category: "Workshop",
      videoId: "cr4H62aVSLI",
    },
    {
      title: "Ardhanarishwara Ashtakam",
      category: "Performance",
      videoId: "mZHIsLEWdPU",
    },
    {
      title: "Murlidhar Kauttuwam",
      category: "Performance",
      videoId: "efA2tQx7ye0",
    },
    {
      title: "NatyaShri Student Presentation",
      category: "Students",
      videoId: "AXOHX9adU0Q",
    },
    {
      title: "Performance | Shreya Mankar",
      category: "Performance",
      videoId: "EeFyOf9D9Xg",
    },
    {
      title: "NatyaShri Dance Production",
      category: "Production",
      videoId: "MSlR17ixS6w",
    },
  ];

  return (

    <section className="videos" id="videos">

      <div className="videos-container">

        {/* SECTION HEADING */}

        <div className="section-heading">

          <p className="section-eyebrow">
            Watch NatyaShri
          </p>

          <h2>Video Library</h2>

          <div className="section-line"></div>

          <p className="videos-intro">
            Explore performances, workshops, training moments
            and artistic presentations from NatyaShri.
          </p>

        </div>


        {/* VIDEO GRID */}

        <div className="videos-grid">

          {videos.map((video) => (

            <VideoCard
              video={video}
              key={video.videoId}
            />

          ))}

        </div>


        {/* YOUTUBE CTA */}

        <div className="youtube-cta">

          <p>
            Discover more performances, workshops and
            artistic moments on the official NatyaShri
            YouTube channel.
          </p>

          <a
            href="https://www.youtube.com/@natyashrischoolofperformin8095"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit YouTube Channel →
          </a>

        </div>

      </div>

    </section>

  );
}

export default Videos;