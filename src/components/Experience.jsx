import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import "./Experience.css";

const EASE = [0.22, 1, 0.36, 1];

function Experience() {
  return (
    <section className="experience" id="experience">

      {/* =========================================
          HEADER
      ========================================= */}

      <div className="experience-header">

        <motion.div
          className="experience-label"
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
          <span>Experience</span>

          <span className="experience-label-line" />
        </motion.div>

        <motion.div
          className="experience-intro"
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
            Stay for the
            <br />
            <em>moment.</em>
          </h2>

          <p>
            At JULIETE, the experience is not something
            to schedule. It is found in the quiet spaces
            between one moment and the next.
          </p>
        </motion.div>

      </div>

      {/* =========================================
          IMAGE
      ========================================= */}

      <motion.div
        className="experience-image-wrap"
        initial={{
          opacity: 0,
          scale: 1.04,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{
          once: true,
          margin: "-100px",
        }}
        transition={{
          duration: 1.3,
          ease: EASE,
        }}
      >
        <img
          src={`${import.meta.env.BASE_URL}experience-ocean.jpg`}
          alt="Watercrafts cruising on the sea near JULIETE"
          className="experience-image"
        />

        <div className="experience-image-caption">
          <span>THE COAST</span>

          <span>01 / 04</span>
        </div>
      </motion.div>

      {/* =========================================
          FOOTER
      ========================================= */}

      <motion.div
        className="experience-footer"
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
        <a
          href="#booking"
          className="experience-cta"
        >
          <span>Plan your stay</span>

          <span className="experience-cta-icon">
            <ArrowRight
              size={17}
              strokeWidth={1.3}
            />
          </span>
        </a>
      </motion.div>

    </section>
  );
}

export default Experience;