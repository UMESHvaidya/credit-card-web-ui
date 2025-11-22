import { useState } from 'react';
import './RewardsCalculator.css';

function RewardsCalculator() {
  const [spending, setSpending] = useState({
    dining: 0,
    travel: 0,
    shopping: 0,
    other: 0
  });

  const [selectedTier, setSelectedTier] = useState('platinum');

  const rewardRates = {
    platinum: {
      dining: 3,
      travel: 5,
      shopping: 2,
      other: 1
    },
    gold: {
      dining: 2,
      travel: 3,
      shopping: 1.5,
      other: 1
    },
    silver: {
      dining: 1.5,
      travel: 2,
      shopping: 1,
      other: 0.5
    }
  };

  const calculateRewards = () => {
    const rates = rewardRates[selectedTier];
    return (
      spending.dining * rates.dining +
      spending.travel * rates.travel +
      spending.shopping * rates.shopping +
      spending.other * rates.other
    );
  };

  const totalSpending = Object.values(spending).reduce((sum, val) => sum + val, 0);
  const totalRewards = calculateRewards();
  const cashbackValue = totalRewards * 0.01; // Assuming 1 point = $0.01

  const handleInputChange = (category, value) => {
    const numValue = Math.max(0, parseFloat(value) || 0);
    setSpending(prev => ({ ...prev, [category]: numValue }));
  };

  return (
    <section className="rewards-calculator" id="calculator">
      <div className="container">
        <div className="calculator-header">
          <h2 className="section-title">Rewards Calculator</h2>
          <p className="section-subtitle">
            See how much you could earn with your spending patterns
          </p>
        </div>

        <div className="calculator-content">
          <div className="calculator-inputs">
            <div className="tier-selector">
              <label>Select Your Tier</label>
              <div className="tier-buttons">
                {['platinum', 'gold', 'silver'].map(tier => (
                  <button
                    key={tier}
                    className={`tier-btn ${selectedTier === tier ? 'active' : ''}`}
                    onClick={() => setSelectedTier(tier)}
                  >
                    {tier.charAt(0).toUpperCase() + tier.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="spending-inputs">
              <div className="input-group">
                <label>
                  <span className="category-icon">🍽️</span>
                  Dining & Restaurants
                </label>
                <div className="input-wrapper">
                  <span className="currency">$</span>
                  <input
                    type="number"
                    value={spending.dining || ''}
                    onChange={(e) => handleInputChange('dining', e.target.value)}
                    placeholder="0"
                    min="0"
                  />
                  <span className="multiplier">×{rewardRates[selectedTier].dining}</span>
                </div>
              </div>

              <div className="input-group">
                <label>
                  <span className="category-icon">✈️</span>
                  Travel & Hotels
                </label>
                <div className="input-wrapper">
                  <span className="currency">$</span>
                  <input
                    type="number"
                    value={spending.travel || ''}
                    onChange={(e) => handleInputChange('travel', e.target.value)}
                    placeholder="0"
                    min="0"
                  />
                  <span className="multiplier">×{rewardRates[selectedTier].travel}</span>
                </div>
              </div>

              <div className="input-group">
                <label>
                  <span className="category-icon">🛍️</span>
                  Shopping & Entertainment
                </label>
                <div className="input-wrapper">
                  <span className="currency">$</span>
                  <input
                    type="number"
                    value={spending.shopping || ''}
                    onChange={(e) => handleInputChange('shopping', e.target.value)}
                    placeholder="0"
                    min="0"
                  />
                  <span className="multiplier">×{rewardRates[selectedTier].shopping}</span>
                </div>
              </div>

              <div className="input-group">
                <label>
                  <span className="category-icon">💳</span>
                  Other Purchases
                </label>
                <div className="input-wrapper">
                  <span className="currency">$</span>
                  <input
                    type="number"
                    value={spending.other || ''}
                    onChange={(e) => handleInputChange('other', e.target.value)}
                    placeholder="0"
                    min="0"
                  />
                  <span className="multiplier">×{rewardRates[selectedTier].other}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="calculator-results">
            <div className="results-card">
              <div className="result-item total-spending">
                <span className="result-label">Monthly Spending</span>
                <span className="result-value">${totalSpending.toLocaleString()}</span>
              </div>

              <div className="result-item total-points">
                <span className="result-label">Points Earned</span>
                <span className="result-value points">{totalRewards.toLocaleString()}</span>
              </div>

              <div className="result-item cashback">
                <span className="result-label">Cashback Value</span>
                <span className="result-value cash">${cashbackValue.toFixed(2)}</span>
              </div>

              <div className="result-item annual">
                <span className="result-label">Annual Value</span>
                <span className="result-value annual-cash">${(cashbackValue * 12).toFixed(2)}</span>
              </div>
            </div>

            <div className="rewards-breakdown">
              <h4>Rewards Breakdown</h4>
              <div className="breakdown-bars">
                {Object.entries(spending).map(([category, amount]) => {
                  const points = amount * rewardRates[selectedTier][category];
                  const percentage = totalRewards > 0 ? (points / totalRewards) * 100 : 0;
                  
                  return (
                    <div key={category} className="breakdown-bar">
                      <div className="bar-label">
                        <span>{category.charAt(0).toUpperCase() + category.slice(1)}</span>
                        <span>{points.toLocaleString()} pts</span>
                      </div>
                      <div className="bar-track">
                        <div 
                          className="bar-fill" 
                          style={{ width: `${percentage}%` }}
                          data-category={category}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RewardsCalculator;
