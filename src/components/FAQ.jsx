import { useState } from 'react';
import './FAQ.css';

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      category: 'General',
      questions: [
        {
          question: 'What makes Bred credit cards different?',
          answer: 'Bred cards are designed for those who demand excellence. We offer premium rewards, exclusive perks, and world-class service that goes beyond traditional credit cards. Our tier system ensures you get benefits that match your lifestyle, from airport lounges to concierge services.'
        },
        {
          question: 'How do I choose the right tier?',
          answer: 'Consider your spending patterns and lifestyle needs. Platinum is ideal for frequent travelers with high spending, Gold offers great value for those who want premium benefits, and Silver is perfect for starting your premium journey. Use our Rewards Calculator to see potential earnings.'
        },
        {
          question: 'Can I upgrade or downgrade my card tier?',
          answer: 'Yes! You can upgrade or downgrade your card tier at any time. Contact our customer service team, and they\'ll help you switch to a tier that better suits your current needs. Some restrictions may apply based on creditworthiness.'
        }
      ]
    },
    {
      category: 'Rewards & Benefits',
      questions: [
        {
          question: 'How do reward points work?',
          answer: 'Earn points on every purchase based on your card tier and spending category. Points never expire and can be redeemed for cash back, travel, merchandise, or statement credits. Each tier has different earning rates, with Platinum offering up to 5x points on select categories.'
        },
        {
          question: 'What travel benefits are included?',
          answer: 'Travel benefits vary by tier. Platinum includes unlimited lounge access, $300 annual travel credit, and comprehensive travel insurance. Gold offers 4 lounge passes annually and $100 travel credit. All tiers include no foreign transaction fees and travel accident insurance.'
        },
        {
          question: 'Are there any purchase protections?',
          answer: 'Yes! All Bred cards include fraud protection, zero liability, extended warranty, and purchase protection. Premium tiers offer additional benefits like price protection, return protection, and cell phone protection.'
        }
      ]
    },
    {
      category: 'Application & Approval',
      questions: [
        {
          question: 'What are the eligibility requirements?',
          answer: 'You must be 18 years or older with a valid government ID, have a verifiable income source, and meet our credit requirements. Specific requirements vary by tier, with Platinum requiring excellent credit (750+), Gold requiring good credit (700+), and Silver requiring fair credit (650+).'
        },
        {
          question: 'How long does approval take?',
          answer: 'Most applications are reviewed within 60 seconds. You\'ll receive an instant decision in most cases. If additional verification is needed, you\'ll hear from us within 7-10 business days. Your card will arrive within 5-7 business days after approval.'
        },
        {
          question: 'Will applying affect my credit score?',
          answer: 'Submitting an application will result in a hard inquiry on your credit report, which may temporarily lower your score by a few points. However, responsible card usage can help build your credit over time through positive payment history.'
        }
      ]
    },
    {
      category: 'Fees & Charges',
      questions: [
        {
          question: 'What are the annual fees?',
          answer: 'Platinum: $550/year, Gold: $250/year, Silver: $95/year (waived first year). Annual fees are charged to your account once per year. Many cardholders find the benefits far exceed the annual fee cost.'
        },
        {
          question: 'Are there foreign transaction fees?',
          answer: 'No! All Bred credit cards have zero foreign transaction fees, making them perfect for international travel and purchases. Use your card anywhere in the world without worrying about additional charges.'
        },
        {
          question: 'What is the APR and how is interest calculated?',
          answer: 'APR varies based on creditworthiness, ranging from 16.99% to 24.99%. Interest is calculated daily on your outstanding balance. Pay your balance in full each month to avoid interest charges completely.'
        }
      ]
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  let globalIndex = 0;

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="faq-header">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Everything you need to know about Bred credit cards
          </p>
        </div>

        <div className="faq-content">
          {faqs.map((category, catIndex) => (
            <div key={catIndex} className="faq-category">
              <h3 className="category-title">{category.category}</h3>
              <div className="faq-list">
                {category.questions.map((faq, qIndex) => {
                  const currentIndex = globalIndex++;
                  const isOpen = openIndex === currentIndex;
                  
                  return (
                    <div
                      key={qIndex}
                      className={`faq-item ${isOpen ? 'open' : ''}`}
                      onClick={() => toggleFAQ(currentIndex)}
                    >
                      <div className="faq-question">
                        <h4>{faq.question}</h4>
                        <div className="faq-icon">
                          <svg
                            className={`icon ${isOpen ? 'rotated' : ''}`}
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                      </div>
                      <div className="faq-answer">
                        <div className="answer-content">
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="faq-cta">
          <div className="cta-card">
            <h3>Still have questions?</h3>
            <p>Our customer service team is here to help 24/7</p>
            <div className="cta-buttons">
              <button className="btn btn-primary">Contact Support</button>
              <button className="btn btn-secondary">Live Chat</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
