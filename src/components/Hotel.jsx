import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import "./Hotel.css";

const EASE = [0.22, 1, 0.36, 1];

function Hotel() {
  return (
    <section className="hotel" id="hotel">
      <div className="hotel-grid">
        <div className="hotel-spine">
          <span>The Hotel</span>
        </div>

        <motion.div
          className="hotel-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: EASE }}
        >
          <h2 className="hotel-heading">
            Where stone
            <br />
            meets sea
          </h2>

         <p className="hotel-copy hotel-copy--lead">
 Built into the cliffside, where the pine forest opens onto the sea, JULIETE was shaped by its landscape rather than imposed upon it. Local stone, reclaimed wood, and linen in tones inspired by the shoreline.
</p>

          <p className="hotel-copy">
            Nineteen rooms. No two alike. Each one framed around a single
            view — the orchard, the cove, or the horizon itself.
          </p>

          <a href="#suites" className="hotel-cta">
            <span>Explore the rooms</span>

            <span className="cta-icon">
              <ArrowRight size={17} strokeWidth={1.5} />
            </span>
          </a>
        </motion.div>

        <motion.div
          className="hotel-image-wrap"
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.3, ease: EASE }}
        >
          <img
          src={`${import.meta.env.BASE_URL}hotel-facade.jpg`}
            alt="JULIETE facade seen from the pine forest"
            className="hotel-image"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hotel;