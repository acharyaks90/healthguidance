import { Icon } from "./Icon"

interface Expert {
  id: string
  name: string
  initials: string
  specialty: string
  qualifications: string
  bio: string
}

const experts: Expert[] = [
  {
    id: "1",
    name: "Dr. Rachel Mitchell",
    initials: "RM",
    specialty: "General Practice",
    qualifications: "MBBS, RACGP",
    bio: "15+ years in primary care with expertise in holistic health assessment",
  },
  {
    id: "2",
    name: "Dr. Amelia Singh",
    initials: "AS",
    specialty: "Mental Health",
    qualifications: "MBBS, FRANZCP",
    bio: "Clinical psychiatrist specializing in anxiety and stress-related conditions",
  },
  {
    id: "3",
    name: "Dr. Nora Kumar",
    initials: "NK",
    specialty: "Lifestyle Medicine",
    qualifications: "BSc, RCEP",
    bio: "Exercise physiologist and lifestyle medicine specialist",
  },
  {
    id: "4",
    name: "Dr. James Peterson",
    initials: "JP",
    specialty: "Cardiology",
    qualifications: "MBBS, FACC",
    bio: "Cardiologist with focus on preventive care and risk assessment",
  },
  {
    id: "5",
    name: "Dr. Lisa Wong",
    initials: "LW",
    specialty: "Nutrition",
    qualifications: "BSc Nutrition, APD",
    bio: "Accredited practicing dietitian specializing in evidence-based nutrition",
  },
  {
    id: "6",
    name: "Dr. Michael O'Brien",
    initials: "MB",
    specialty: "Sleep Medicine",
    qualifications: "MBBS, FCCP",
    bio: "Sleep specialist with expertise in sleep disorders and circadian rhythms",
  },
]

export function ExpertPanels() {
  return (
    <section className="expert-panels">
      <div className="expert-panels-header">
        <span className="section-kicker">Our Expert Panel</span>
        <h2>Meet our clinical advisors</h2>
        <p>
          Our diverse panel of qualified healthcare professionals reviews and
          validates all recommendations to ensure they meet clinical standards.
        </p>
      </div>

      <div className="expert-panels-grid">
        {experts.map((expert) => (
          <div key={expert.id} className="expert-card">
            <div className="expert-portrait">{expert.initials}</div>
            <div className="expert-info">
              <h3>{expert.name}</h3>
              <p className="specialty">{expert.specialty}</p>
              <p className="qualifications">{expert.qualifications}</p>
              <p className="bio">{expert.bio}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="expert-panels-stats">
        <div className="stat-item">
          <strong>24+</strong>
          <span>Clinical advisors</span>
        </div>
        <div className="stat-item">
          <strong>12</strong>
          <span>Specialties represented</span>
        </div>
        <div className="stat-item">
          <strong>100%</strong>
          <span>Peer reviewed</span>
        </div>
      </div>
    </section>
  )
}
