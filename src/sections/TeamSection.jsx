import { team } from '../data/team'
import SectionHeader from '../components/SectionHeader'

export default function TeamSection() {
  return (
    <section className="section team-section">
      <div className="container">
        <SectionHeader eyebrow="Our team" title="People behind dependable support" text="Our team brings a practical, customer-focused approach to every IT requirement." align="center" />
        <div className="team-grid">
          {team.map((person) => (
            <article className="team-card" key={person.name}>
              <div className="avatar">
                {person.image ? (
                  <img src={person.image} alt={`${person.name} – IT Support Team`} loading="lazy" />
                ) : (
                  <>
                    <span>{person.initials}</span>
                    <div className="avatar-grid" />
                  </>
                )}
              </div>
              <h3>{person.name}</h3>
              <p>IT Support Team</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
