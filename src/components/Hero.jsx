import { useEffect, useState, useRef } from "react";
import "./Hero.css";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Mouse tracking for card tilt effect
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
  };

  const handleCardClick = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className={`hero-title ${isVisible ? "visible" : ""}`}>
            <span className="word word-1">Not</span>
            <span className="word word-2">Everybody</span>
            <span className="word word-3">Gets</span>
            <span className="word word-4">It</span>
          </h1>

          <p className="hero-subtitle">
            The credit card for those who demand{" "}
            <span className="gold-accent">excellence</span>
          </p>

          <div className="hero-card-container">
            <div
              className={`credit-card-wrapper ${isFlipped ? "flipped" : ""}`}
              onClick={handleCardClick}
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              {/* Front of Card */}
              <div className="credit-card credit-card-front">
                <div className="card-shine"></div>
                <div className="card-content">
                  <div className="card-chip"></div>
                  <div className="card-logo">BRED</div>
                  <div className="card-number">•••• •••• •••• 8472</div>
                  <div className="card-footer">
                    <div className="card-holder">
                      <div className="card-label">CARDHOLDER</div>
                      <div className="card-name">ELITE MEMBER</div>
                    </div>
                    <div className="card-expiry">
                      <div className="card-label">VALID THRU</div>
                      <div className="card-date">12/28</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Back of Card */}
              <div className="credit-card credit-card-back">
                <div className="card-shine"></div>
                <div className="magnetic-stripe"></div>
                <div className="signature-panel">
                  <div className="signature-text">Elite Member</div>
                  <div className="cvv-box">
                    <div className="cvv-label">CVV</div>
                    <div className="cvv-number">***</div>
                  </div>
                </div>
                <div className="card-back-footer">
                  <div className="card-back-logo">BRED</div>
                  <div className="card-back-text">
                    For customer service call: 1-800-BRED-247
                    <br />
                    www.bred.com
                  </div>
                </div>
                <div className="hologram"></div>
              </div>
            </div>
            <p className="card-hint">Click card to flip</p>
          </div>

          <button className="cta-button">
            <span>Apply Now</span>
            <div className="button-shine"></div>
          </button>
        </div>
      </div>

      {/* Animated gold particles */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`,
            }}
          ></div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
