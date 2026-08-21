import { motion } from "framer-motion";
import "./Gallery.css";

const EASE = [0.22, 1, 0.36, 1];

const images = [
  {
    src: `${import.meta.env.BASE_URL}gallery-room.jpg`,
    alt: "JULIETE room overlooking the ocean",
    className: "gallery-image gallery-image--large",
  },
  {
    src: `${import.meta.env.BASE_URL}gallery-suite.jpg`,
    alt: "JULIETE suite with sea view",
    className: "gallery-image gallery-image--small",
  },
  {
    src: `${import.meta.env.BASE_URL}gallery-ocean.jpg`,
    alt: "Ocean and coastal landscape near JULIETE",
    className: "gallery-image gallery-image--medium",
  },
  {
    src: `${import.meta.env.BASE_URL}gallery-sunset.jpg`,
    alt: "Quiet sunset overlooking the ocean at JULIETE",
    className: "gallery-image gallery-image--small",
  },
];

function Gallery() {
  return (
    <section className="gallery" id="gallery">

      {/* =========================================
          HEADER
      ========================================= */}

      <div className="gallery-header">

        <motion.div
          className="gallery-label"
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            margin: "-100px",
          }}
          transition={{
            duration: 0.9,
            ease: EASE,
          }}
        >
          <span>Gallery</span>

          <span className="gallery-label-line" />
        </motion.div>

        <motion.div
          className="gallery-heading"
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            margin: "-100px",
          }}
          transition={{
            duration: 1,
            ease: EASE,
          }}
        >
          <h2>
            A sense
            <br />
            <em>of place.</em>
          </h2>

          <p>
            A collection of moments, spaces and landscapes
            that make JULIETE what it is.
          </p>
        </motion.div>

      </div>

      {/* =========================================
          GALLERY GRID
      ========================================= */}

      <div className="gallery-grid">

        {images.map((image, index) => (
          <motion.figure
            className={image.className}
            key={image.src}
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              margin: "-80px",
            }}
            transition={{
              duration: 1,
              delay: index * 0.12,
              ease: EASE,
            }}
          >
            <img
              src={image.src}
              alt={image.alt}
            />
          </motion.figure>
        ))}

      </div>

      {/* =========================================
          FOOTER
      ========================================= */}

      <motion.div
        className="gallery-footer"
        initial={{
          opacity: 0,
          y: 20,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          margin: "-80px",
        }}
        transition={{
          duration: 0.9,
          ease: EASE,
        }}
      >
        <span>JULIETE · 01 — 04</span>
      </motion.div>

    </section>
  );
}

export default Gallery;