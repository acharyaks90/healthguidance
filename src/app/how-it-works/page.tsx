'use client'

import { Navigation } from "@/components/Navigation"
import { Icon } from "@/components/Icon"

export default function HowItWorksPage() {
  return (
    <div className="app-shell">
      <Navigation onChatOpen={() => {}} />

      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 24px' }}>
        <div style={{ marginBottom: '50px' }}>
          <h1 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '12px', color: '#000' }}>
            How Aroha Works
          </h1>
          <p style={{ fontSize: '18px', color: '#666', marginBottom: '24px' }}>
            A simple three-step process to understand your health and find the right expert
          </p>
        </div>

        {/* Step 1 */}
        <section style={{ marginBottom: '50px', paddingBottom: '40px', borderBottom: '1px solid #eee' }}>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
            <div style={{
              minWidth: '60px',
              width: '60px',
              height: '60px',
              backgroundColor: 'var(--teal)',
              color: 'white',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              fontWeight: '700'
            }}>
              1
            </div>
            <div>
              <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '12px', color: '#000' }}>
                Describe Your Concern
              </h2>
              <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#666', marginBottom: '16px' }}>
                Tell us what you're experiencing. Use your own words—no medical jargon needed.
                Share your symptoms, health concerns, lifestyle details, and how worried you are (1-5 scale).
              </p>
              <div style={{
                backgroundColor: '#f5f5f5',
                padding: '16px',
                borderRadius: '8px',
                fontSize: '14px',
                color: '#666'
              }}>
                <strong style={{ color: '#000' }}>Example:</strong> "I've had back pain for 3 days,
                feeling stressed, and not sleeping well. I'm quite worried about it."
              </div>
            </div>
          </div>
        </section>

        {/* Step 2 */}
        <section style={{ marginBottom: '50px', paddingBottom: '40px', borderBottom: '1px solid #eee' }}>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
            <div style={{
              minWidth: '60px',
              width: '60px',
              height: '60px',
              backgroundColor: 'var(--teal)',
              color: 'white',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              fontWeight: '700'
            }}>
              2
            </div>
            <div>
              <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '12px', color: '#000' }}>
                AI Analysis + Expert Review
              </h2>
              <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#666', marginBottom: '16px' }}>
                Aroha's AI analyzes your situation using evidence-based health pathways.
                Each pathway is reviewed by our diverse panel of healthcare professionals:
              </p>
              <ul style={{ marginLeft: '20px', fontSize: '15px', lineHeight: 1.7, color: '#666' }}>
                <li style={{ marginBottom: '8px' }}>Doctors (General Practice, Specialists)</li>
                <li style={{ marginBottom: '8px' }}>Yoga Therapists & Movement Experts</li>
                <li style={{ marginBottom: '8px' }}>Ayurveda & Homeopathy Practitioners</li>
                <li style={{ marginBottom: '8px' }}>Nutritionists & Dietitians</li>
                <li>Fitness Coaches & Wellness Experts</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Step 3 */}
        <section style={{ marginBottom: '50px' }}>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
            <div style={{
              minWidth: '60px',
              width: '60px',
              height: '60px',
              backgroundColor: 'var(--teal)',
              color: 'white',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              fontWeight: '700'
            }}>
              3
            </div>
            <div>
              <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '12px', color: '#000' }}>
                Get Your Guidance
              </h2>
              <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#666', marginBottom: '16px' }}>
                Receive personalized guidance on:
              </p>
              <ul style={{ marginLeft: '20px', fontSize: '15px', lineHeight: 1.7, color: '#666' }}>
                <li style={{ marginBottom: '8px' }}>
                  <strong style={{ color: '#000' }}>Urgency Level:</strong> Is this urgent or can it wait?
                </li>
                <li style={{ marginBottom: '8px' }}>
                  <strong style={{ color: '#000' }}>Right Expert:</strong> Which type of health professional might help
                </li>
                <li style={{ marginBottom: '8px' }}>
                  <strong style={{ color: '#000' }}>Safe Next Steps:</strong> What you can do today
                </li>
                <li>
                  <strong style={{ color: '#000' }}>Lifestyle Changes:</strong> Preventive and wellness actions
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section style={{ marginTop: '60px', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '32px', color: '#000' }}>
            Key Features
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '24px'
          }}>
            <div style={{
              padding: '24px',
              border: '1px solid #e8e8e8',
              borderRadius: '12px',
              backgroundColor: '#fafafa'
            }}>
              <div style={{ marginBottom: '12px', fontSize: '32px' }}>✓</div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: '#000' }}>
                Not a Diagnosis
              </h3>
              <p style={{ fontSize: '14px', color: '#666' }}>
                Guidance only. Always consult professionals for diagnosis and treatment.
              </p>
            </div>

            <div style={{
              padding: '24px',
              border: '1px solid #e8e8e8',
              borderRadius: '12px',
              backgroundColor: '#fafafa'
            }}>
              <div style={{ marginBottom: '12px', fontSize: '32px' }}>✓</div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: '#000' }}>
                Expert Reviewed
              </h3>
              <p style={{ fontSize: '14px', color: '#666' }}>
                24+ healthcare professionals validate every pathway for accuracy.
              </p>
            </div>

            <div style={{
              padding: '24px',
              border: '1px solid #e8e8e8',
              borderRadius: '12px',
              backgroundColor: '#fafafa'
            }}>
              <div style={{ marginBottom: '12px', fontSize: '32px' }}>✓</div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: '#000' }}>
                Privacy Protected
              </h3>
              <p style={{ fontSize: '14px', color: '#666' }}>
                Your health information is private and not used to identify you.
              </p>
            </div>

            <div style={{
              padding: '24px',
              border: '1px solid #e8e8e8',
              borderRadius: '12px',
              backgroundColor: '#fafafa'
            }}>
              <div style={{ marginBottom: '12px', fontSize: '32px' }}>✓</div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: '#000' }}>
                Multiple Approaches
              </h3>
              <p style={{ fontSize: '14px', color: '#666' }}>
                Covers modern medicine, yoga, Ayurveda, homeopathy, and fitness.
              </p>
            </div>

            <div style={{
              padding: '24px',
              border: '1px solid #e8e8e8',
              borderRadius: '12px',
              backgroundColor: '#fafafa'
            }}>
              <div style={{ marginBottom: '12px', fontSize: '32px' }}>✓</div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: '#000' }}>
                Always Available
              </h3>
              <p style={{ fontSize: '14px', color: '#666' }}>
                Get guidance anytime, day or night, when you need it most.
              </p>
            </div>

            <div style={{
              padding: '24px',
              border: '1px solid #e8e8e8',
              borderRadius: '12px',
              backgroundColor: '#fafafa'
            }}>
              <div style={{ marginBottom: '12px', fontSize: '32px' }}>✓</div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: '#000' }}>
                No Diagnosis Claims
              </h3>
              <p style={{ fontSize: '14px', color: '#666' }}>
                Clear about limitations. Never presents guidance as medical diagnosis.
              </p>
            </div>
          </div>
        </section>

        {/* When to Seek Help */}
        <section style={{
          backgroundColor: '#FFF3CD',
          border: '2px solid #FFC107',
          borderRadius: '12px',
          padding: '32px',
          marginTop: '40px'
        }}>
          <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '16px', color: '#000' }}>
            When to Seek Professional Help
          </h3>
          <p style={{ marginBottom: '16px', color: '#333' }}>
            Aroha provides guidance, but please seek immediate professional help if you experience:
          </p>
          <ul style={{ marginLeft: '20px', fontSize: '15px', lineHeight: 1.7, color: '#333' }}>
            <li style={{ marginBottom: '8px' }}>Life-threatening emergencies</li>
            <li style={{ marginBottom: '8px' }}>Severe or persistent symptoms</li>
            <li style={{ marginBottom: '8px' }}>Thoughts of self-harm</li>
            <li>Any condition requiring professional diagnosis or treatment</li>
          </ul>
        </section>
      </main>

      <footer style={{ padding: '40px 24px', borderTop: '1px solid #eee', textAlign: 'center', marginTop: '60px' }}>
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
