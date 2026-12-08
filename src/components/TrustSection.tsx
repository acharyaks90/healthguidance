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
        <div style={{ marginTop: '32px', fontStyle: 'italic', color: '#666', fontSize: '16px' }}>
          "Guidance should help people feel informed, not alarmed."
        </div>
      </div>
    </section>
  )
}
