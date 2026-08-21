import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import "./Suites.css";

const EASE = [0.22, 1, 0.36, 1];

const suites = [
  {
    number: "01",
    name: "Ocean Suite",
    description:
      "A quiet room framed by the horizon, with natural textures and uninterrupted views of the sea.",
    details: "King bed · Ocean view",
    image: `${import.meta.env.BASE_URL}suite-ocean.jpg`,
    featured: true,
  },
  {
    number: "02",
    name: "Forest Suite",
    description:
      "Wrapped in pine and morning light, a slower kind of stay.",
    details: "King bed · Forest view",
    image: `${import.meta.env.BASE_URL}suite-forest.jpg`,
  },
  {
    number: "03",
    name: "Garden Suite",
    description:
      "A private retreat surrounded by native gardens and quiet paths.",
    details: "King bed · Garden view",
    image: `${import.meta.env.BASE_URL}suite-garden.jpg`,
  },
];

function Suites() {
  const featuredSuite = suites[0];
  const secondarySuites = suites.slice(1);

  return (
    <section className="suites" id="suites">
      {/* =========================================
          HEADER
      ========================================= */}

      <div className="suites-header">
        <motion.div
          className="suites-label"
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
          <span>02</span>
          <span className="suites-label-line" />
          <span>The Suites</span>
        </motion.div>

        <motion.h2
          initial={{
            opacity: 0,
            y: 40,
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
          Rooms shaped
          <br />
          by the landscape.
        </motion.h2>

        <motion.p
          className="suites-intro"
          initial={{
            opacity: 0,
            y: 25,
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
            delay: 0.15,
            ease: EASE,
          }}
        >
          Nineteen rooms, each with its own relationship
          <br className="desktop-break" />
          to the forest, the garden, or the sea.
        </motion.p>
      </div>

      {/* =========================================
          FEATURED SUITE
      ========================================= */}

      <motion.article
        className="suite-featured"
        initial={{
          opacity: 0,
          y: 50,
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
          duration: 1.1,
          ease: EASE,
        }}
      >
        <div className="suite-featured-image-wrap">
          <img
            src={featuredSuite.image}
            alt={`${featuredSuite.name} at JULIETE`}
            className="suite-image"
          />

          <div className="suite-image-overlay" />

          <div className="suite-number">
            {featuredSuite.number}
          </div>
        </div>

        <div className="suite-featured-info">
          <p className="suite-kicker">
            {featuredSuite.details}
          </p>

          <h3>{featuredSuite.name}</h3>

          <p className="suite-description">
            {featuredSuite.description}
          </p>

          <a
            href="#booking"
            className="suite-link"
          >
            <span>Explore suite</span>

            <span className="suite-link-icon">
              <ArrowRight
                size={16}
                strokeWidth={1.4}
              />
            </span>
          </a>
        </div>
      </motion.article>

      {/* =========================================
          SECONDARY SUITES
      ========================================= */}

      <div className="suites-secondary">
        {secondarySuites.map((suite, index) => (
          <motion.article
            className="suite-card"
            key={suite.number}
            initial={{
              opacity: 0,
              y: 40,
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
              delay: index * 0.12,
              ease: EASE,
            }}
          >
            <div className="suite-card-image-wrap">
              <img
                src={suite.image}
                alt={`${suite.name} at JULIETE`}
                className="suite-image"
              />

              <div className="suite-image-overlay" />

              <span className="suite-card-number">
                {suite.number}
              </span>
            </div>

            <div className="suite-card-info">
              <div>
                <p className="suite-kicker">
                  {suite.details}
                </p>

                <h3>{suite.name}</h3>
              </div>

              <a
                href="#booking"
                className="suite-card-link"
                aria-label={`Explore ${suite.name}`}
              >
                <ArrowRight
                  size={17}
                  strokeWidth={1.4}
                />
              </a>
            </div>

            <p className="suite-card-description">
              {suite.description}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Suites;