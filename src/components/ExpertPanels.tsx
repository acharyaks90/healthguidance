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
    specialty: "General Practice",
    qualifications: "MBBS, RACGP",
    experience: "15+ years",
    bio: "Primary care with expertise in holistic health assessment",
  },
  {
    id: "2",
    name: "Dr. Amelia Singh",
    initials: "AS",
    specialty: "Mental Health",
    qualifications: "MBBS, FRANZCP",
    experience: "12+ years",
    bio: "Clinical psychiatrist specializing in anxiety and stress-related conditions",
  },
  {
    id: "3",
    name: "Dr. Nora Kumar",
    initials: "NK",
    specialty: "Lifestyle Medicine",
    qualifications: "BSc, RCEP",
    experience: "10+ years",
    bio: "Exercise physiologist and lifestyle medicine specialist",
  },
  {
    id: "4",
    name: "Dr. James Peterson",
    initials: "JP",
    specialty: "Cardiology",
    qualifications: "MBBS, FACC",
    experience: "18+ years",
    bio: "Cardiologist with focus on preventive care and risk assessment",
  },
  {
    id: "5",
    name: "Dr. Lisa Wong",
    initials: "LW",
    specialty: "Nutrition",
    qualifications: "BSc Nutrition, APD",
    experience: "14+ years",
    bio: "Accredited practicing dietitian specializing in evidence-based nutrition",
  },
  {
    id: "6",
    name: "Dr. Michael O'Brien",
    initials: "MB",
    specialty: "Sleep Medicine",
    qualifications: "MBBS, FCCP",
    experience: "16+ years",
    bio: "Sleep specialist with expertise in sleep disorders and circadian rhythms",
  },
]

export function ExpertPanels() {
  return (
    <section style={styles.section}>
      <div style={styles.header}>
        <span style={styles.kicker}>Our Expert Panel</span>
        <h2 style={styles.h2}>Meet our clinical advisors</h2>
        <p style={styles.description}>
          Our diverse panel of qualified healthcare professionals reviews and
          validates all recommendations to ensure they meet clinical standards.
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
        .expert-panels {
          padding: 60px 24px;
        }

        .expert-panels-header {
          text-align: center;
          margin-bottom: 48px;
        }

        .expert-panels-header .section-kicker {
          display: block;
          font-size: 14px;
          font-weight: 500;
          color: var(--teal);
          margin-bottom: 12px;
          letter-spacing: 0.5px;
        }

        .expert-panels-header h2 {
          font-size: 32px;
          font-weight: 600;
          margin: 0 0 12px 0;
          color: var(--black);
        }

        .expert-panels-header p {
          font-size: 15px;
          color: #666;
          max-width: 500px;
          margin: 0 auto;
        }

        .expert-panels-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-bottom: 48px;
        }

        .expert-card {
          background: white;
          border: 1px solid #e8e8e8;
          border-radius: 12px;
          padding: 24px;
          transition: all 0.3s ease;
        }

        .expert-card:hover {
          border-color: var(--teal);
          box-shadow: 0 8px 24px rgba(0, 180, 160, 0.1);
        }

        .expert-portrait {
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, var(--teal), #0aa896);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 18px;
          margin-bottom: 16px;
        }

        .expert-info h3 {
          font-size: 17px;
          font-weight: 600;
          margin: 0 0 8px 0;
          color: var(--black);
        }

        .credentials-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background-color: rgba(0, 180, 160, 0.08);
          color: var(--teal);
          font-size: 12px;
          font-weight: 600;
          padding: 6px 10px;
          border-radius: 6px;
          margin-bottom: 10px;
          letter-spacing: 0.3px;
        }

        .credentials-badge svg {
          width: 12px;
          height: 12px;
        }

        .expert-info .specialty {
          font-size: 14px;
          color: var(--teal);
          font-weight: 500;
          margin: 8px 0 6px 0;
        }

        .expert-info .experience {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          color: #888;
          margin: 6px 0 12px 0;
        }

        .expert-info .experience svg {
          width: 12px;
          height: 12px;
        }

        .expert-info .bio {
          font-size: 14px;
          color: #666;
          line-height: 1.5;
          margin: 0;
        }

        .expert-panels-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 24px;
          padding: 32px;
          background: linear-gradient(135deg, rgba(0, 180, 160, 0.03) 0%, rgba(0, 180, 160, 0) 100%);
          border-radius: 12px;
          text-align: center;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .stat-item strong {
          font-size: 28px;
          font-weight: 600;
          color: var(--teal);
        }

        .stat-item span {
          font-size: 13px;
          color: #666;
        }

        @media (max-width: 768px) {
          .expert-panels-grid {
            grid-template-columns: 1fr;
          }

          .expert-panels-header h2 {
            font-size: 24px;
          }

          .expert-panels-stats {
            grid-template-columns: repeat(2, 1fr);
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
