import { Icon } from "./Icon"
import { SYMPTOM_OPTIONS } from "@/lib/constants"

// Use first 6 symptoms from the full assessment list
const symptoms = SYMPTOM_OPTIONS.slice(0, 6)

interface HeroProps {
  query: string
  onQueryChange: (value: string) => void
  selected: string[]
  onToggleSymptom: (symptom: string) => void
  onSubmit: () => void
}

export function Hero({
  query,
  onQueryChange,
  selected,
  onToggleSymptom,
  onSubmit,
}: HeroProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      onSubmit()
    }
  }

  return (
    <section className="hero">
      <div className="eyebrow">
        <span className="online-dot" /> AI-powered health guidance, reviewed by doctors
      </div>
      <h1>
        Not sure which health expert to consult
        <br />
        <em>or what to do about your health?</em>
      </h1>
      <p className="hero-copy">
        Describe what you're experiencing. Aroha connects you with the right health expert—whether a doctor, yoga trainer, Ayurveda practitioner, homeopathy expert, or fitness coach—and guides you on what to do today.
      </p>

      <div className="guide-card">
        <div className="guide-heading">
          <span className="guide-icon">
            <Icon name="sparkle" />
          </span>
          <div>
            <h2>What's been bothering you?</h2>
            <p>Use your own words — no medical terms needed.</p>
          </div>
        </div>
        <div className="search-box">
          <Icon name="search" size={21} />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="For example: I've had lower back pain for 3 days..."
            aria-label="Describe your health concern"
          />
          <button onClick={onSubmit} aria-label="Start health guide">
            <Icon name="arrow" size={18} />
          </button>
        </div>

        {/* Trust & Safety Callouts */}
        <div className="trust-callouts">
          <div className="callout">
            <Icon name="shield" size={16} />
            <span>Not a diagnosis</span>
          </div>
          <div className="callout">
            <Icon name="heart" size={16} />
            <span>Privacy protected</span>
          </div>
          <div className="callout">
            <Icon name="check" size={16} />
            <span>Expert reviewed</span>
          </div>
        </div>

        <div className="divider">
          <span>or choose what feels closest</span>
        </div>

        {/* Expandable Symptoms List */}
        <div className="symptom-section">
          <div className="symptom-list">
            {symptoms.map((symptom) => (
              <button
                key={symptom}
                onClick={() => onToggleSymptom(symptom)}
                className={selected.includes(symptom) ? "selected" : ""}
              >
                {selected.includes(symptom) && <Icon name="check" size={15} />}
                {symptom}
              </button>
            ))}
          </div>

          <a href="#health-concerns" className="explore-link">
            <span className="plus-icon">+</span>
            Explore all health concerns
          </a>
        </div>

        {/* Main CTA Button - Always Visible */}
        <button className="primary-action hero-cta" onClick={onSubmit}>
          Get Health Guidance{" "}
          <Icon name="arrow" size={17} />
        </button>
      </div>
      <p className="safety-line">
        <strong>If this feels life-threatening,</strong> call your local
        emergency services immediately.
      </p>

      <style>{`
        .trust-callouts {
          display: flex;
          gap: 12px;
          justify-content: center;
          margin: 16px 0 20px 0;
          flex-wrap: wrap;
        }

        .callout {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          color: #666;
          font-weight: 500;
        }

        .callout svg {
          color: var(--teal);
        }

        .symptom-section {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .explore-link {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          font-size: 14px;
          color: var(--teal);
          text-decoration: none;
          font-weight: 500;
          padding: 8px 12px;
          border-radius: 6px;
          transition: all 0.2s ease;
          cursor: pointer;
        }

        .explore-link:hover {
          background-color: rgba(0, 180, 160, 0.08);
          text-decoration: underline;
        }

        .plus-icon {
          font-size: 18px;
          font-weight: 300;
          color: var(--teal);
        }

        .hero-cta {
          margin-top: 24px !important;
          font-size: 16px !important;
          padding: 14px 32px !important;
          font-weight: 600 !important;
          min-width: 100% !important;
        }

        @media (max-width: 768px) {
          .trust-callouts {
            font-size: 12px;
            gap: 8px;
          }

          .callout {
            font-size: 12px;
          }

          .explore-link {
            font-size: 13px;
          }
        }
      `}</style>
    </section>
  )
}
