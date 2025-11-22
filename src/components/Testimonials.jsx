import { useEffect, useRef } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Victoria Chen',
    title: 'Tech Entrepreneur',
    quote: 'Bred transformed how I manage my business expenses. The rewards are simply unmatched.',
    rating: 5
  },
  {
    name: 'Marcus Rodriguez',
    title: 'Investment Banker',
    quote: 'Finally, a credit card that understands luxury. The concierge service is worth every penny.',
    rating: 5
  },
  {
    name: 'Isabella Laurent',
    title: 'Fashion Designer',
    quote: 'From Paris to Tokyo, Bred opens doors I never knew existed. Truly elite.',
    rating: 5
  },
  {
    name: 'James Patterson',
    title: 'CEO',
    quote: 'The security features give me peace of mind. This is the card I trust with everything.',
    rating: 5
  },
  {
    name: 'Sophia Nakamura',
    title: 'Venture Capitalist',
    quote: 'Premium rewards, premium service. Bred delivers on every promise.',
    rating: 5
  },
  {
    name: 'Alexander Sterling',
    title: 'Real Estate Mogul',
    quote: 'I have never experienced such exceptional service from a credit card company.',
    rating: 5
  }
];

const Testimonials = () => {
  const titleRef = useRef(null);
  
  // Duplicate testimonials for seamless loop
  const extendedTestimonials = [...testimonials, ...testimonials];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    if (titleRef.current) observer.observe(titleRef.current);

    return () => {
      if (titleRef.current) observer.unobserve(titleRef.current);
    };
  }, []);

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <h2 ref={titleRef} className="testimonials-title fade-in">
          What <span className="text-gold-gradient">Elite Members</span> Say
        </h2>
        
        <div className="testimonials-marquee">
          <div className="testimonials-track">
            {extendedTestimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card glass-card">
                <div className="testimonial-stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="star">★</span>
                  ))}
                </div>
                <p className="testimonial-quote">"{testimonial.quote}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="author-info">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-title">{testimonial.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
