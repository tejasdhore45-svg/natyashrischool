function Locations() {
  const locations = [
    {
      number: "01",
      title: "Sindhu Vihar",
      address: [
        "28 L Sindhu Vihar, Mule, Solapur",
        "Near Celebration Hotel",
        "Maharashtra, India"
      ],
      mapLink: "https://share.google/dbhVgrYHDbtEzEYu3"
    },
    {
      number: "02",
      title: "Jule Branch",
      address: [
        "Basement of Devini Eye Care Centre",
        "Jule",
        "Solapur, Maharashtra, India"
      ],
      mapLink: "https://share.google/EqJToLNevHvAUY8yJ"
    }
  ];

  const phoneNumber = "+919172890424";

  return (
    <section className="locations" id="locations">

      <div className="locations-container">

        {/* Heading */}

        <div className="section-heading">

          <p className="section-eyebrow">
            Visit NatyaShri
          </p>

          <h2>
            Our Locations
          </h2>

          <div className="section-line"></div>

          <p className="locations-intro">
            Find your nearest NatyaShri learning space and
            connect with the academy for current batch details.
          </p>

        </div>


        {/* Location Cards */}

        <div className="locations-grid">

          {locations.map((location) => (
            <article
              className="location-card"
              key={location.number}
            >

              <span className="location-number">
                {location.number}
              </span>

              <h3>
                {location.title}
              </h3>


              <div className="location-address">

                {location.address.map((line, index) => (
                  <p key={index}>
                    {line}
                  </p>
                ))}

              </div>


              {/* Actions */}

              <div className="location-actions">

                <a
                  href={location.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location-button location-button-primary"
                >
                  View on Google Maps
                </a>

                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                    location.address.join(", ")
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location-button"
                >
                  Get Directions
                </a>

                <a
                  href={`tel:${phoneNumber}`}
                  className="location-button"
                >
                  Call
                </a>

                <a
                  href={`https://wa.me/${phoneNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location-button"
                >
                  WhatsApp
                </a>

              </div>

            </article>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Locations;