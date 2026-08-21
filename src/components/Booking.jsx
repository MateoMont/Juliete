import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import "./Booking.css";

const EASE = [0.22, 1, 0.36, 1];

function Booking() {
  return (
    <section className="booking" id="booking">

      {/* =========================================
          BACKGROUND IMAGE
      ========================================= */}

      <motion.div
        className="booking-image-wrap"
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
          duration: 1.4,
          ease: EASE,
        }}
      >
        <img
         
          src={`${import.meta.env.BASE_URL}gallery-sunset.jpg`}
          alt="Sunset overlooking the ocean at JULIETE"
          className="booking-image"
        />
      </motion.div>

      {/* =========================================
          OVERLAY
      ========================================= */}

      <div className="booking-overlay" />

      {/* =========================================
          CONTENT
      ========================================= */}

      <div className="booking-content">

        <motion.div
          className="booking-label"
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
          <span>Reservations</span>

          <span className="booking-label-line" />
        </motion.div>

        <motion.h2
          initial={{
            opacity: 0,
            y: 35,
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
          Your place
          <br />
          <em>by the sea.</em>
        </motion.h2>

        <motion.p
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
          A quiet stay shaped by nature, light and the rhythm
          of the ocean.
        </motion.p>

        <motion.a
          href="#contact"
          className="booking-button"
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
            delay: 0.3,
            ease: EASE,
          }}
        >
          <span>Book your stay</span>

          <span className="booking-button-icon">
            <ArrowRight
              size={17}
              strokeWidth={1.5}
            />
          </span>
        </motion.a>

      </div>

      {/* =========================================
          INDEX
      ========================================= */}

      <div className="booking-index">
        <span>JULIETE</span>
        <span>05 — 05</span>
      </div>

    </section>
  );
}

export default Booking;