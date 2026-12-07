import { Icon } from "./Icon"

interface Expert {
  id: string
  name: string
  initials: string
  specialty: string
  qualifications: string
  bio: string
  experience: string
}

const experts: Expert[] = [
  {
    id: "1",
    name: "Dr. Rachel Mitchell",
    initials: "RM",
    specialty: "General Practice - MD",
    qualifications: "MBBS, RACGP",
    experience: "15+ years",
    bio: "Primary care with expertise in holistic health assessment",
  },
  {
    id: "2",
    name: "Dr. Amelia Singh",
    initials: "AS",
    specialty: "Mental Health - Psychiatrist",
    qualifications: "MBBS, FRANZCP",
    experience: "12+ years",
    bio: "Clinical psychiatrist specializing in anxiety and stress-related conditions",
  },
  {
    id: "3",
    name: "Priya Sharma",
    initials: "PS",
    specialty: "Yoga & Movement - Instructor",
    qualifications: "RYT-500, Certified Yoga Therapist",
    experience: "10+ years",
    bio: "Yoga therapist specializing in therapeutic sequences for health conditions",
  },
  {
    id: "4",
    name: "Vaidya Deepak Nair",
    initials: "DN",
    specialty: "Ayurveda - Practitioner",
    qualifications: "B.A.M.S, Registered Ayurvedic Practitioner",
    experience: "14+ years",
    bio: "Ayurvedic health expert specializing in preventive wellness and dosha balancing",
  },
  {
    id: "5",
    name: "Dr. James Peterson",
    initials: "JP",
    specialty: "Fitness & Strength - Coach",
    qualifications: "NASM-CPT, Fitness Specialist",
    experience: "12+ years",
    bio: "Certified fitness coach specializing in strength training and conditioning",
  },
  {
    id: "6",
    name: "Dr. Homayun Tablets",
    initials: "HT",
    specialty: "Homeopathy - Practitioner",
    qualifications: "B.H.M.S, Registered Homeopath",
    experience: "13+ years",
    bio: "Homeopathic health expert specializing in chronic disease management",
  },
  {
    id: "7",
    name: "Dr. Lisa Wong",
    initials: "LW",
    specialty: "Nutrition - Dietitian",
    qualifications: "BSc Nutrition, APD",
    experience: "14+ years",
    bio: "Accredited practicing dietitian specializing in evidence-based nutrition",
  },
  {
    id: "8",
    name: "Michael O'Brien",
    initials: "MB",
    specialty: "Sleep & Wellness - Coach",
    qualifications: "Sleep Coach Certification, Wellness Expert",
    experience: "11+ years",
    bio: "Sleep and wellness specialist with expertise in sleep hygiene and circadian rhythm management",
  },
]

export function ExpertPanels() {
  return (
    <section id="expert-panel" style={styles.section}>
      <div style={styles.header}>
        <span style={styles.kicker}>Our Expert Panel</span>
        <h2 style={styles.h2}>Diverse health experts, one goal</h2>
        <p style={styles.description}>
          Our panel brings together doctors, yoga therapists, Ayurveda practitioners, homeopathy experts, fitness coaches, and nutritionists to provide comprehensive health guidance across all wellness approaches.
        </p>
      </div>

      <div style={styles.grid}>
        {experts.map((expert) => (
          <div key={expert.id} style={styles.card}>
            <div style={styles.portrait}>{expert.initials}</div>
            <div style={styles.info}>
              <h3 style={styles.cardTitle}>{expert.name}</h3>
              <div style={styles.badge}>
                <Icon name="check" size={14} />
                <span>{expert.qualifications}</span>
              </div>
              <p style={styles.specialty}>{expert.specialty}</p>
              <p style={styles.experience}>
                <Icon name="sparkle" size={12} />
                <span>{expert.experience} experience</span>
              </p>
              <p style={styles.bio}>{expert.bio}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={styles.stats}>
        <div style={styles.statItem}>
          <strong style={styles.statValue}>24+</strong>
          <span style={styles.statLabel}>Clinical advisors</span>
        </div>
        <div style={styles.statItem}>
          <strong style={styles.statValue}>12</strong>
          <span style={styles.statLabel}>Specialties represented</span>
        </div>
        <div style={styles.statItem}>
          <strong style={styles.statValue}>100%</strong>
          <span style={styles.statLabel}>Peer reviewed</span>
        </div>
      </div>

      <style>{`
        [style*="display: grid"] {
          display: grid !important;
        }
        @media (max-width: 768px) {
          [style*="grid-template-columns: repeat(auto-fit"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

const styles = {
  section: {
    padding: '60px 24px',
  },
  header: {
    textAlign: 'center' as const,
    marginBottom: '48px',
  },
  kicker: {
    display: 'block',
    fontSize: '14px',
    fontWeight: 500,
    color: 'var(--teal)',
    marginBottom: '12px',
    letterSpacing: '0.5px',
  },
  h2: {
    fontSize: '32px',
    fontWeight: 600,
    margin: '0 0 12px 0',
    color: 'var(--black)',
  },
  description: {
    fontSize: '15px',
    color: '#666',
    maxWidth: '500px',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '24px',
    marginBottom: '48px',
  },
  card: {
    background: 'white',
    border: '1px solid #e8e8e8',
    borderRadius: '12px',
    padding: '24px',
    transition: 'all 0.3s ease',
  },
  portrait: {
    width: '56px',
    height: '56px',
    background: 'linear-gradient(135deg, var(--teal), #0aa896)',
    color: 'white',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 600,
    fontSize: '18px',
    marginBottom: '16px',
  },
  info: {
    display: 'flex',
    flexDirection: 'column' as const,
  },
  cardTitle: {
    fontSize: '17px',
    fontWeight: 600,
    margin: '0 0 8px 0',
    color: 'var(--black)',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: 'rgba(0, 180, 160, 0.08)',
    color: 'var(--teal)',
    fontSize: '12px',
    fontWeight: 600,
    padding: '6px 10px',
    borderRadius: '6px',
    marginBottom: '10px',
    letterSpacing: '0.3px',
    width: 'fit-content',
  },
  specialty: {
    fontSize: '14px',
    color: 'var(--teal)',
    fontWeight: 500,
    margin: '8px 0 6px 0',
  },
  experience: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '13px',
    color: '#888',
    margin: '6px 0 12px 0',
  },
  bio: {
    fontSize: '14px',
    color: '#666',
    lineHeight: 1.5,
    margin: '0',
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '24px',
    padding: '32px',
    background: 'linear-gradient(135deg, rgba(0, 180, 160, 0.03) 0%, rgba(0, 180, 160, 0) 100%)',
    borderRadius: '12px',
    textAlign: 'center' as const,
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '8px',
  },
  statValue: {
    fontSize: '28px',
    fontWeight: 600,
    color: 'var(--teal)',
  },
  statLabel: {
    fontSize: '13px',
    color: '#666',
  },
}
