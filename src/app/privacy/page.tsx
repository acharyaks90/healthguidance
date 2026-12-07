'use client'

import { Navigation } from "@/components/Navigation"
import { Icon } from "@/components/Icon"

export default function PrivacyPage() {
  return (
    <div className="app-shell">
      <Navigation onChatOpen={() => {}} />

      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 24px' }}>
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '12px' }}>
            Privacy Policy
          </h1>
          <p style={{ fontSize: '16px', color: '#666', marginBottom: '24px' }}>
            Last updated: December 2026
          </p>
        </div>

        <div style={{ lineHeight: 1.8, color: '#333' }}>
          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px', color: '#000' }}>
              1. Introduction
            </h2>
            <p>
              Aroha ("we", "us", "our", or "Company") operates the health guidance platform.
              This page informs you of our policies regarding the collection, use, and disclosure
              of personal data when you use our Service.
            </p>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px', color: '#000' }}>
              2. Information Collection and Use
            </h2>
            <p style={{ marginBottom: '12px' }}>We collect several different types of information:</p>
            <ul style={{ marginLeft: '20px', marginBottom: '12px' }}>
              <li style={{ marginBottom: '8px' }}>
                <strong>Health Information:</strong> Symptoms, health concerns, and lifestyle details you share
              </li>
              <li style={{ marginBottom: '8px' }}>
                <strong>Device Information:</strong> Device type, browser, IP address
              </li>
              <li style={{ marginBottom: '8px' }}>
                <strong>Usage Data:</strong> Pages visited, features used, interaction patterns
              </li>
              <li>
                <strong>Communication Data:</strong> Messages and feedback you provide
              </li>
            </ul>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px', color: '#000' }}>
              3. Use of Data
            </h2>
            <p style={{ marginBottom: '12px' }}>Aroha uses the collected data for various purposes:</p>
            <ul style={{ marginLeft: '20px', marginBottom: '12px' }}>
              <li style={{ marginBottom: '8px' }}>Provide and maintain our Service</li>
              <li style={{ marginBottom: '8px' }}>Notify you about changes to our Service</li>
              <li style={{ marginBottom: '8px' }}>Allow you to participate in interactive features</li>
              <li style={{ marginBottom: '8px' }}>Provide customer support</li>
              <li style={{ marginBottom: '8px' }}>Gather analysis or valuable information</li>
              <li>Improve and optimize our Service</li>
            </ul>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px', color: '#000' }}>
              4. Security of Data
            </h2>
            <p>
              The security of your data is important to us but remember that no method of transmission
              over the Internet or method of electronic storage is 100% secure. While we strive to use
              commercially acceptable means to protect your information, we cannot guarantee its absolute security.
            </p>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px', color: '#000' }}>
              5. Changes to This Privacy Policy
            </h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by
              posting the new Privacy Policy on this page and updating the "effective date" at the top.
            </p>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px', color: '#000' }}>
              6. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at:
              <br />
              Email: privacy@aroha.health
              <br />
              Address: Health Guidance Platform, Aroha Inc.
            </p>
          </section>

          <div style={{
            backgroundColor: 'rgba(0, 180, 160, 0.08)',
            border: '1px solid rgba(0, 180, 160, 0.2)',
            borderRadius: '8px',
            padding: '20px',
            marginTop: '40px',
            display: 'flex',
            gap: '12px',
            alignItems: 'flex-start'
          }}>
            <span style={{ display: 'flex', flexShrink: 0 }}>
              <Icon name="shield" size={16} />
            </span>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
              Your privacy is important to us. We are committed to protecting your personal information.
            </p>
          </div>
        </div>
      </main>

      <footer style={{ padding: '40px 24px', borderTop: '1px solid #eee', textAlign: 'center' }}>
        <a className="brand" href="/" style={{ textDecoration: 'none', color: 'var(--teal)', fontWeight: 600 }}>
          <span style={{ marginRight: '8px' }}>
            <Icon name="heart" size={18} />
          </span>
          Aroha
        </a>
        <p style={{ color: '#666', marginTop: '12px' }}>Health clarity, with care.</p>
      </footer>
    </div>
  )
}
