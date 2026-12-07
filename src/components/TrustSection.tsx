import { Icon } from "./Icon"

export function TrustSection() {
  return (
    <section className="trust-section" id="trust">
      <div className="trust-copy">
        <span className="section-kicker">Built around trust</span>
        <h2>
          AI for clarity.
          <br />
          Experts for confidence.
        </h2>
        <p>
          Aroha's recommendations use transparent clinical pathways reviewed by
          qualified professionals across physical, mental, and lifestyle health.
        </p>
        <div className="trust-points">
          <span>
            <Icon name="check" size={15} /> Verified credentials
          </span>
          <span>
            <Icon name="check" size={15} /> Clear scope of care
          </span>
          <span>
            <Icon name="check" size={15} /> No paid rankings
          </span>
        </div>
      </div>
      <div className="expert-panel">
        <div className="expert-stack">
          <div className="expert-item portrait portrait-one">
            <div className="portrait-initials">RM</div>
            <div className="expert-name">Dr. Rachel Mitchell</div>
            <div className="expert-title">General Practice - MD</div>
          </div>
          <div className="expert-item portrait portrait-two">
            <div className="portrait-initials">PS</div>
            <div className="expert-name">Priya Sharma</div>
            <div className="expert-title">Yoga Therapist</div>
          </div>
          <div className="expert-item portrait portrait-three">
            <div className="portrait-initials">DN</div>
            <div className="expert-name">Vaidya Deepak</div>
            <div className="expert-title">Ayurveda Practitioner</div>
          </div>
          <div className="expert-item portrait portrait-four">
            <div className="portrait-initials">HT</div>
            <div className="expert-name">Dr. Homayun</div>
            <div className="expert-title">Homeopathy Expert</div>
          </div>
        </div>
        <div className="expert-stat">
          <strong>24+</strong>
          <span>Clinical advisors</span>
        </div>
        <div className="panel-divider" />
        <div className="expert-stat">
          <strong>12</strong>
          <span>Specialties represented</span>
        </div>
        <div className="quote">
          "Guidance should help people feel informed, not alarmed."
        </div>
      </div>

      <style>{`
        .expert-item {
          position: relative;
          text-align: center;
        }

        .portrait-initials {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
        }

        .expert-name {
          font-size: 13px;
          font-weight: 600;
          margin-top: 8px;
          color: var(--black);
          white-space: nowrap;
        }

        .expert-title {
          font-size: 11px;
          color: #888;
          margin-top: 2px;
        }

        .portrait-four {
          background: linear-gradient(135deg, #FF6B6B, #FF8E53) !important;
          z-index: 1;
          transform: translateX(-40px);
        }

        @media (max-width: 768px) {
          .expert-name {
            font-size: 12px;
          }
          .expert-title {
            font-size: 10px;
          }
          .portrait-four {
            transform: translateX(-30px);
          }
        }
      `}</style>
    </section>
  )
}
