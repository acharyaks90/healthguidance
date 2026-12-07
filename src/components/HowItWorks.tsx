import { Icon } from "./Icon"

export function HowItWorks() {
  return (
    <section className="how-it-works">
      <div className="section-container">
        <div className="section-header">
          <span className="section-kicker">How Aroha Works</span>
          <h2>Three simple steps to clarity</h2>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Describe</h3>
            <p>Tell us what you're experiencing—symptoms, concerns, lifestyle details. Use your own words, no medical terms needed.</p>
            <div className="step-icon">
              <Icon name="message" size={32} />
            </div>
          </div>

          <div className="step-arrow">
            <Icon name="arrow" size={24} />
          </div>

          <div className="step-card">
            <div className="step-number">2</div>
            <h3>Understand</h3>
            <p>Aroha's AI analyzes your situation with clinical guidance from 24+ qualified healthcare professionals reviewing every pathway.</p>
            <div className="step-icon">
              <Icon name="sparkle" size={32} />
            </div>
          </div>

          <div className="step-arrow">
            <Icon name="arrow" size={24} />
          </div>

          <div className="step-card">
            <div className="step-number">3</div>
            <h3>Act</h3>
            <p>Get clear guidance on urgency level, which healthcare providers might help, and safe next steps you can take today.</p>
            <div className="step-icon">
              <Icon name="check" size={32} />
            </div>
          </div>
        </div>

        <div className="trust-features">
          <div className="feature">
            <Icon name="shield" size={20} />
            <div>
              <strong>Not a diagnosis</strong>
              <p>Guidance only—see a doctor for diagnosis and treatment</p>
            </div>
          </div>
          <div className="feature">
            <Icon name="user" size={20} />
            <div>
              <strong>Clinically reviewed</strong>
              <p>24+ healthcare professionals validate our pathways</p>
            </div>
          </div>
          <div className="feature">
            <Icon name="heart" size={20} />
            <div>
              <strong>Always available</strong>
              <p>Get guidance anytime, day or night, when you need it</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .how-it-works {
          padding: 80px 24px;
          background: linear-gradient(135deg, rgba(0, 180, 160, 0.05) 0%, rgba(0, 180, 160, 0) 100%);
          border-top: 1px solid rgba(0, 180, 160, 0.1);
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
          margin: 0;
          color: var(--black);
          letter-spacing: -0.5px;
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 32px;
          margin-bottom: 50px;
          align-items: center;
        }

        @media (max-width: 768px) {
          .steps-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }

        .step-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--teal);
          transform: rotate(90deg);
        }

        @media (max-width: 768px) {
          .step-arrow {
            transform: rotate(0deg);
            height: 24px;
          }
        }

        .step-card {
          background: white;
          padding: 36px 28px;
          border-radius: 14px;
          border: 2px solid #f0f0f0;
          position: relative;
          transition: all 0.3s ease;
        }

        .step-card:hover {
          border-color: var(--teal);
          box-shadow: 0 12px 32px rgba(0, 180, 160, 0.12);
          transform: translateY(-2px);
        }

        .step-number {
          position: absolute;
          top: -18px;
          left: 28px;
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, var(--teal), #0aa896);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 18px;
          box-shadow: 0 4px 12px rgba(0, 180, 160, 0.3);
        }

        .step-card h3 {
          font-size: 22px;
          font-weight: 700;
          margin: 18px 0 14px 0;
          color: var(--black);
          letter-spacing: -0.3px;
        }

        .step-card p {
          font-size: 15px;
          color: #666;
          line-height: 1.6;
          margin: 0;
        }

        .step-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 20px;
          color: var(--teal);
          opacity: 0.3;
        }

        .trust-features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 24px;
          padding: 40px 32px;
          background: linear-gradient(135deg, rgba(0, 180, 160, 0.03) 0%, rgba(0, 180, 160, 0) 100%);
          border-radius: 14px;
          border: 2px solid #f0f0f0;
        }

        .feature {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }

        .feature svg {
          color: var(--teal);
          flex-shrink: 0;
          margin-top: 3px;
          width: 22px;
          height: 22px;
        }

        .feature strong {
          display: block;
          font-size: 16px;
          font-weight: 700;
          color: var(--black);
          margin-bottom: 6px;
          letter-spacing: -0.2px;
        }

        .feature p {
          font-size: 14px;
          color: #666;
          margin: 0;
          line-height: 1.6;
        }
      `}</style>
    </section>
  )
}
