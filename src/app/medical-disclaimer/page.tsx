'use client'

import { Navigation } from "@/components/Navigation"
import { Icon } from "@/components/Icon"

export default function MedicalDisclaimerPage() {
  return (
    <div className="app-shell">
      <Navigation onChatOpen={() => {}} />

      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 24px' }}>
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '12px' }}>
            Medical Disclaimer
          </h1>
          <p style={{ fontSize: '16px', color: '#666', marginBottom: '24px' }}>
            Important information about Aroha's services and limitations
          </p>
        </div>

        <div style={{
          backgroundColor: '#FFF3CD',
          border: '2px solid #FFC107',
          borderRadius: '8px',
          padding: '20px',
          marginBottom: '40px',
          display: 'flex',
          gap: '16px',
          alignItems: 'flex-start'
        }}>
          <span style={{ color: '#FF6B6B', flexShrink: 0, display: 'flex' }}>
            <Icon name="shield" size={24} />
          </span>
          <div>
            <strong style={{ fontSize: '16px', display: 'block', marginBottom: '8px' }}>
              Important: Aroha Provides Guidance, Not Medical Diagnosis
            </strong>
            <p style={{ margin: 0, fontSize: '14px', color: '#333' }}>
              Aroha is NOT a substitute for professional medical advice, diagnosis, or treatment.
              Always consult with a qualified healthcare provider for any health concerns.
            </p>
          </div>
        </div>

        <div style={{ lineHeight: 1.8, color: '#333' }}>
          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px', color: '#000' }}>
              1. No Medical Diagnosis
            </h2>
            <p>
              The information, tools, and services provided by Aroha are intended for educational
              purposes only. They are not designed to diagnose, treat, cure, or prevent any disease.
              Aroha does not provide medical diagnosis or medical advice.
            </p>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px', color: '#000' }}>
              2. When to Seek Professional Help
            </h2>
            <p style={{ marginBottom: '12px' }}>
              Please seek professional medical advice if you experience:
            </p>
            <ul style={{ marginLeft: '20px', marginBottom: '12px' }}>
              <li style={{ marginBottom: '8px' }}>Severe or persistent symptoms</li>
              <li style={{ marginBottom: '8px' }}>Chest pain or difficulty breathing</li>
              <li style={{ marginBottom: '8px' }}>Severe headaches or vision changes</li>
              <li style={{ marginBottom: '8px' }}>Thoughts of self-harm or suicide</li>
              <li style={{ marginBottom: '8px' }}>Allergic reactions</li>
              <li>Any condition you believe is serious or life-threatening</li>
            </ul>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px', color: '#000' }}>
              3. Emergency Situations
            </h2>
            <p style={{ marginBottom: '12px' }}>
              <strong>If you believe you are experiencing a medical emergency:</strong>
            </p>
            <ul style={{ marginLeft: '20px', marginBottom: '12px' }}>
              <li style={{ marginBottom: '8px' }}>Call your local emergency services immediately</li>
              <li style={{ marginBottom: '8px' }}>Go to the nearest emergency room</li>
              <li>Do not wait for online guidance</li>
            </ul>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px', color: '#000' }}>
              4. Personal Responsibility
            </h2>
            <p>
              You are responsible for your own health decisions. By using Aroha, you acknowledge that
              you understand and agree that Aroha provides educational guidance only. You should always
              consult with appropriate professionals before making health-related decisions.
            </p>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px', color: '#000' }}>
              5. Expert Review
            </h2>
            <p>
              While Aroha's pathways are reviewed by qualified healthcare professionals, the guidance
              provided is based on general health information and may not apply to your specific situation.
              Professional medical judgment should not be replaced by automated guidance systems.
            </p>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px', color: '#000' }}>
              6. Limitation of Liability
            </h2>
            <p>
              Aroha is provided "as is" without warranties. We are not liable for any direct, indirect,
              incidental, special, or consequential damages arising from the use of or inability to use
              the service or the information provided.
            </p>
          </section>

          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '16px', color: '#000' }}>
              7. Changes to Disclaimer
            </h2>
            <p>
              Aroha reserves the right to modify this disclaimer at any time. Changes will be posted
              on this page. Your continued use of the service constitutes your acceptance of the updated disclaimer.
            </p>
          </section>

          <div style={{
            backgroundColor: 'rgba(255, 107, 107, 0.08)',
            border: '1px solid rgba(255, 107, 107, 0.2)',
            borderRadius: '8px',
            padding: '20px',
            marginTop: '40px'
          }}>
            <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
              <strong>Remember:</strong> This disclaimer does not create a doctor-patient relationship.
              Always consult with qualified healthcare professionals for medical advice.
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
