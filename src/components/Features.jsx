import { Shield, Award, Zap, TrendingUp, Lock, Gem } from 'lucide-react';
import { useEffect, useRef } from 'react';
import './Features.css';

const features = [
  {
    Icon: Shield,
    title: 'Protected',
    description: 'Military-grade security for every transaction',
    size: 'large' // Bento grid size
  },
  {
    Icon: Award,
    title: 'Exclusive',
    description: 'VIP access to elite experiences worldwide',
    size: 'medium'
  },
  {
    Icon: Zap,
    title: 'Instant',
    description: 'Real-time approvals and notifications',
    size: 'medium'
  },
  {
    Icon: TrendingUp,
    title: 'Rewarding',
    description: 'Unmatched cashback and premium rewards',
    size: 'large'
  },
  {
    Icon: Lock,
    title: 'Private',
    description: 'Your data stays encrypted and confidential',
    size: 'medium'
  },
  {
    Icon: Gem,
    title: 'Premium',
    description: 'Luxury perks reserved for members only',
    size: 'medium'
  }
];

const Features = () => {
  const featureRefs = useRef([]);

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

    featureRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      featureRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <section className="features" id="features">
      <div className="container">
        <h2 className="features-title fade-in">
          <span className="text-gold-gradient">Excellence</span> in Every Detail
        </h2>
        
        <div className="features-bento">
          {features.map((feature, index) => {
            const { Icon, title, description, size } = feature;
            return (
              <div 
                key={index} 
                ref={(el) => (featureRefs.current[index] = el)}
                className={`feature-card glass-card bento-${size} fade-in`}
              >
                <div className="feature-icon-wrapper">
                  <div className="feature-icon-glow"></div>
                  <Icon className="feature-icon" size={size === 'large' ? 56 : 48} strokeWidth={1.5} />
                </div>
                <h3 className="feature-title">{title}</h3>
                <p className="feature-description">{description}</p>
                <div className="feature-card-shine"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
