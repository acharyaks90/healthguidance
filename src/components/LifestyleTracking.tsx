import { Icon } from "./Icon"

export function LifestyleTracking() {
  return (
    <section className="lifestyle-tracking">
      <div className="section-container">
        <div className="section-header">
          <span className="section-kicker">Daily Wellness Tracking</span>
          <h2>Monitor what matters</h2>
          <p className="section-subtitle">
            Track your diet, exercise, and lifestyle patterns to understand what impacts your health
          </p>
        </div>

        <div className="tracking-grid">
          <div className="tracking-card">
            <div className="card-icon">
              <Icon name="heart" size={40} />
            </div>
            <h3>Exercise Tracking</h3>
            <p>Log daily physical activities and movement. Connect your activity patterns to your health concerns and guidance.</p>
            <div className="tracking-stats">
              <span>✓ Minutes active</span>
              <span>✓ Activity type</span>
              <span>✓ Consistency trends</span>
            </div>
          </div>

          <div className="tracking-card">
            <div className="card-icon">
              <Icon name="message" size={40} />
            </div>
            <h3>Diet & Nutrition</h3>
            <p>Record your meals and eating habits. See how dietary choices correlate with your symptoms and overall wellbeing.</p>
            <div className="tracking-stats">
              <span>✓ Meal logging</span>
              <span>✓ Nutritional insights</span>
              <span>✓ Dietary patterns</span>
            </div>
          </div>

          <div className="tracking-card">
            <div className="card-icon">
              <Icon name="sparkle" size={40} />
            </div>
            <h3>Lifestyle Insights</h3>
            <p>Combine exercise and diet data with your health journey. AI-powered recommendations adapt to your tracked lifestyle.</p>
            <div className="tracking-stats">
              <span>✓ Personalized suggestions</span>
              <span>✓ Pattern recognition</span>
              <span>✓ Progress visualization</span>
            </div>
          </div>
        </div>

        <div className="tracking-benefit">
          <div className="benefit-icon">
            <Icon name="check" size={24} />
          </div>
          <div className="benefit-text">
            <strong>Holistic Health View</strong>
            <p>Your daily habits directly influence health outcomes. By tracking diet and exercise alongside your symptoms, you gain clarity on what works best for your unique health needs.</p>
          </div>
        </div>
      </div>

      <style>{`
        .lifestyle-tracking {
          padding: 80px 24px;
          background: linear-gradient(135deg, rgba(255, 107, 107, 0.03) 0%, rgba(255, 107, 107, 0) 100%);
          border-bottom: 1px solid rgba(0, 180, 160, 0.1);
        }

        .section-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .section-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .section-header .section-kicker {
          display: block;
          font-size: 14px;
          font-weight: 500;
          color: var(--teal);
          margin-bottom: 12px;
          letter-spacing: 0.5px;
        }

        .section-header h2 {
          font-size: 36px;
          font-weight: 700;
          margin: 0 0 16px 0;
          color: var(--black);
          letter-spacing: -0.5px;
        }

        .section-subtitle {
          font-size: 18px;
          color: #666;
          margin: 0;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.6;
        }

        .tracking-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 32px;
          margin-bottom: 50px;
        }

        @media (max-width: 768px) {
          .tracking-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }

        .tracking-card {
          background: white;
          padding: 36px 28px;
          border-radius: 14px;
          border: 2px solid #f0f0f0;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .tracking-card:hover {
          border-color: var(--teal);
          box-shadow: 0 12px 32px rgba(0, 180, 160, 0.12);
          transform: translateY(-2px);
        }

        .card-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, rgba(0, 180, 160, 0.1), rgba(0, 180, 160, 0.05));
          border-radius: 12px;
          color: var(--teal);
          margin-bottom: 20px;
        }

        .tracking-card h3 {
          font-size: 20px;
          font-weight: 700;
          margin: 0 0 12px 0;
          color: var(--black);
          letter-spacing: -0.3px;
        }

        .tracking-card > p {
          font-size: 15px;
          color: #666;
          line-height: 1.6;
          margin: 0 0 20px 0;
          flex-grow: 1;
        }

        .tracking-stats {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding-top: 20px;
          border-top: 1px solid #f0f0f0;
        }

        .tracking-stats span {
          font-size: 14px;
          color: #666;
          display: flex;
          align-items: center;
        }

        .tracking-benefit {
          display: flex;
          gap: 20px;
          align-items: flex-start;
          padding: 32px;
          background: linear-gradient(135deg, rgba(0, 180, 160, 0.05) 0%, rgba(0, 180, 160, 0) 100%);
          border-radius: 14px;
          border: 2px solid rgba(0, 180, 160, 0.1);
        }

        .benefit-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, var(--teal), #0aa896);
          border-radius: 50%;
          color: white;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .benefit-text strong {
          display: block;
          font-size: 18px;
          font-weight: 700;
          color: var(--black);
          margin-bottom: 8px;
          letter-spacing: -0.2px;
        }

        .benefit-text p {
          font-size: 15px;
          color: #666;
          margin: 0;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .section-header h2 {
            font-size: 28px;
          }

          .section-subtitle {
            font-size: 16px;
          }

          .tracking-benefit {
            flex-direction: column;
            gap: 16px;
          }

          .benefit-icon {
            width: 40px;
            height: 40px;
          }
        }
      `}</style>
    </section>
  )
}
