'use client'

import { Navigation } from "@/components/Navigation"
import { ExpertPanels } from "@/components/ExpertPanels"
import { Icon } from "@/components/Icon"

export default function ExpertsPage() {
  return (
    <div className="app-shell">
      <Navigation onChatOpen={() => {}} />

      <main>
        <section className="page-hero">
          <div className="hero-content">
            <h1>Our Expert Panel</h1>
            <p>
              Aroha is built on a foundation of clinical expertise. Our diverse
              panel of qualified healthcare professionals reviews and validates
              all recommendations to ensure they meet the highest standards of
              care.
            </p>
          </div>
        </section>

        <ExpertPanels />

        <section className="expert-credentials">
          <div className="credentials-content">
            <h2>Why trust Aroha experts?</h2>
            <div className="credentials-grid">
              <div className="credential-item">
                <Icon name="check" size={24} />
                <h3>Verified Credentials</h3>
                <p>
                  All advisors have documented qualifications and current
                  registrations with relevant professional bodies.
                </p>
              </div>
              <div className="credential-item">
                <Icon name="check" size={24} />
                <h3>Diverse Specialties</h3>
                <p>
                  Our panel spans physical health, mental health, lifestyle
                  medicine, and preventive care.
                </p>
              </div>
              <div className="credential-item">
                <Icon name="check" size={24} />
                <h3>Peer Reviewed</h3>
                <p>
                  All clinical pathways and recommendations are reviewed and
                  validated by multiple experts.
                </p>
              </div>
              <div className="credential-item">
                <Icon name="check" size={24} />
                <h3>No Paid Rankings</h3>
                <p>
                  Our recommendations are evidence-based, not influenced by
                  commercial partnerships.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="/">
          <span className="brand-mark">
            <Icon name="heart" size={18} />
          </span>
          <span>Aroha</span>
        </a>
        <p>Health clarity, with care.</p>
        <div>
          <a href="/privacy">Privacy</a>
          <a href="/medical-disclaimer">Medical disclaimer</a>
          <a href="/how-it-works">How it works</a>
        </div>
      </footer>
    </div>
  )
}
