import { useState } from 'react';
import './TierComparison.css';

function TierComparison() {
  const [billingCycle, setBillingCycle] = useState('annual');

  const tiers = {
    platinum: {
      name: 'Platinum',
      icon: '💎',
      color: '#a855f7',
      tagline: 'The Ultimate Premium Experience',
      price: {
        annual: 550,
        monthly: 50
      },
      rewards: {
        dining: '5x',
        travel: '5x',
        shopping: '3x',
        other: '2x'
      },
      benefits: [
        'Unlimited airport lounge access',
        '$300 annual travel credit',
        'Priority customer service 24/7',
        'No foreign transaction fees',
        'Comprehensive travel insurance',
        'Concierge service',
        'Exclusive event access',
        'Hotel elite status'
      ],
      highlight: true
    },
    gold: {
      name: 'Gold',
      icon: '👑',
      color: '#fbbf24',
      tagline: 'Premium Benefits, Great Value',
      price: {
        annual: 250,
        monthly: 25
      },
      rewards: {
        dining: '3x',
        travel: '3x',
        shopping: '2x',
        other: '1x'
      },
      benefits: [
        'Airport lounge access (4x/year)',
        '$100 annual travel credit',
        'Extended warranty protection',
        'No foreign transaction fees',
        'Travel insurance',
        'Purchase protection',
        'Roadside assistance',
        'Cell phone protection'
      ],
      highlight: false
    },
    silver: {
      name: 'Silver',
      icon: '⭐',
      color: '#94a3b8',
      tagline: 'Start Your Premium Journey',
      price: {
        annual: 95,
        monthly: 10
      },
      rewards: {
        dining: '2x',
        travel: '2x',
        shopping: '1x',
        other: '1x'
      },
      benefits: [
        'No annual fee first year',
        'Extended warranty',
        'Purchase protection',
        'Travel accident insurance',
        'Auto rental insurance',
        'Price protection',
        'Return protection',
        'Baggage insurance'
      ],
      highlight: false
    }
  };

  return (
    <section className="tier-comparison" id="compare">
      <div className="container">
        <div className="comparison-header">
          <h2 className="section-title">Choose Your Tier</h2>
          <p className="section-subtitle">
            Find the perfect card that matches your lifestyle
          </p>
          
          <div className="billing-toggle">
            <button
              className={billingCycle === 'monthly' ? 'active' : ''}
              onClick={() => setBillingCycle('monthly')}
            >
              Monthly
            </button>
            <button
              className={billingCycle === 'annual' ? 'active' : ''}
              onClick={() => setBillingCycle('annual')}
            >
              Annual
              <span className="save-badge">Save 15%</span>
            </button>
          </div>
        </div>

        <div className="comparison-grid">
          {Object.entries(tiers).map(([key, tier]) => (
            <div
              key={key}
              className={`tier-column ${tier.highlight ? 'highlighted' : ''}`}
              data-tier={key}
            >
              {tier.highlight && (
                <div className="popular-badge">Most Popular</div>
              )}
              
              <div className="tier-header">
                <div className="tier-icon" style={{ color: tier.color }}>
                  {tier.icon}
                </div>
                <h3 className="tier-name">{tier.name}</h3>
                <p className="tier-tagline">{tier.tagline}</p>
                
                <div className="tier-pricing">
                  <div className="price">
                    <span className="currency">$</span>
                    <span className="amount">{tier.price[billingCycle]}</span>
                    <span className="period">/{billingCycle === 'annual' ? 'year' : 'month'}</span>
                  </div>
                  {billingCycle === 'annual' && (
                    <p className="price-note">
                      ${(tier.price.annual / 12).toFixed(2)}/month
                    </p>
                  )}
                </div>
              </div>

              <div className="tier-rewards">
                <h4 className="rewards-title">Rewards Rate</h4>
                <div className="rewards-list">
                  <div className="reward-item">
                    <span className="reward-category">🍽️ Dining</span>
                    <span className="reward-rate">{tier.rewards.dining} points</span>
                  </div>
                  <div className="reward-item">
                    <span className="reward-category">✈️ Travel</span>
                    <span className="reward-rate">{tier.rewards.travel} points</span>
                  </div>
                  <div className="reward-item">
                    <span className="reward-category">🛍️ Shopping</span>
                    <span className="reward-rate">{tier.rewards.shopping} points</span>
                  </div>
                  <div className="reward-item">
                    <span className="reward-category">💳 Other</span>
                    <span className="reward-rate">{tier.rewards.other} points</span>
                  </div>
                </div>
              </div>

              <div className="tier-benefits">
                <h4 className="benefits-title">Benefits Included</h4>
                <ul className="benefits-list">
                  {tier.benefits.map((benefit, index) => (
                    <li key={index} className="benefit-item">
                      <svg className="check-icon" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button className="tier-cta-btn">
                Apply for {tier.name}
              </button>
            </div>
          ))}
        </div>

        <div className="comparison-footer">
          <p className="footer-note">
            All cards include fraud protection, zero liability, and credit monitoring.
          </p>
        </div>
      </div>
    </section>
  );
}

export default TierComparison;
