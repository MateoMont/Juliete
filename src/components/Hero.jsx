import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown, ArrowRight, Menu, X } from "lucide-react";
import "./Hero.css";

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const imageX = useSpring(mouseX, {
    stiffness: 40,
    damping: 20,
  });

  const imageY = useSpring(mouseY, {
    stiffness: 40,
    damping: 20,
  });

  const contentX = useSpring(mouseX, {
    stiffness: 50,
    damping: 25,
  });

  useEffect(() => {
    const handleMouseMove = (event) => {
      if (window.innerWidth <= 768) {
        return;
      }

      const x =
        (event.clientX / window.innerWidth - 0.5) * 10;

      const y =
        (event.clientY / window.innerHeight - 0.5) * 10;

      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <section className="hero">
      {/* Background image */}
      <motion.div
        className="hero-image-wrapper"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 1.8,
          ease: "easeOut",
        }}
      >
        <motion.img
          className="hero-image"
          src={`${import.meta.env.BASE_URL}hotel-hero.jpg`}
          alt="JULIETE boutique hotel surrounded by nature and ocean"
          initial={{
            scale: 1.05,
          }}
          animate={{
            scale: 1.15,
          }}
          style={{
            x: imageX,
            y: imageY,
          }}
          transition={{
            scale: {
              duration: 12,
              ease: "easeOut",
            },
          }}
        />
      </motion.div>

      {/* Overlay */}
      <div className="hero-overlay" />

      {/* Navigation */}
      <motion.header
        className="hero-nav"
        initial={{
          opacity: 0,
          y: -20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
          delay: 0.5,
          ease: "easeOut",
        }}
      >
        <a
          href="#top"
          className="brand"
          onClick={closeMenu}
        >
          JULIETE
        </a>

        <nav className="desktop-nav">
          <a href="#hotel">The Hotel</a>
          <a href="#suites">Suites</a>
          <a href="#experience">Experience</a>
          <a href="#gallery">Gallery</a>
        </nav>

        <a
          href="#booking"
          className="booking-link"
        >
          <span>Book your stay</span>

          <ArrowRight
            size={15}
            strokeWidth={1.5}
          />
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label={
            menuOpen ? "Close menu" : "Open menu"
          }
          aria-expanded={menuOpen}
          onClick={() =>
            setMenuOpen((current) => !current)
          }
        >
          {menuOpen ? (
            <X size={22} />
          ) : (
            <Menu size={22} />
          )}
        </button>
      </motion.header>

      {/* Mobile navigation */}
      <motion.div
        className="mobile-menu"
        initial={false}
        animate={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen
            ? "auto"
            : "none",
        }}
        transition={{
          duration: 0.3,
        }}
      >
        <nav>
          <a href="#hotel" onClick={closeMenu}>
            The Hotel
          </a>

          <a href="#suites" onClick={closeMenu}>
            Suites
          </a>

          <a
            href="#experience"
            onClick={closeMenu}
          >
            Experience
          </a>

          <a href="#gallery" onClick={closeMenu}>
            Gallery
          </a>

          <a href="#booking" onClick={closeMenu}>
            Book your stay
          </a>
        </nav>
      </motion.div>

      {/* Hero content */}
      <motion.div
        className="hero-content"
        style={{
          x: contentX,
        }}
      >
        <motion.p
          className="hero-eyebrow"
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 1,
            ease: "easeOut",
          }}
        >
          Boutique hotel · Ocean retreat
        </motion.p>

        <motion.h1
          initial={{
            opacity: 0,
            y: 45,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1.2,
            delay: 1.15,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          JULIETE
        </motion.h1>

        <motion.p
          className="hero-tagline"
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 1.4,
            ease: "easeOut",
          }}
        >
          A quiet place
          <br />
          between earth and ocean.
        </motion.p>

        <motion.a
          href="#hotel"
          className="hero-cta"
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
            delay: 1.7,
            ease: "easeOut",
          }}
        >
          <span>Discover JULIETE</span>

          <span className="cta-icon">
            <ArrowRight
              size={17}
              strokeWidth={1.5}
            />
          </span>
        </motion.a>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 1,
          delay: 2.2,
        }}
      >
        <span>Scroll</span>

        <motion.div
          animate={{
            y: [0, 6, 0],
          }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ArrowDown
            size={15}
            strokeWidth={1.2}
          />
        </motion.div>
      </motion.div>

      {/* Page indicator */}
      <div className="hero-index">
        <span>01</span>

        <span className="index-line" />

        <span>04</span>
      </div>
    </section>
  );
}

export default Hero;