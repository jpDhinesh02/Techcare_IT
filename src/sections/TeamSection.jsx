import { useState } from 'react'
import { team } from '../data/team'
import SectionHeader from '../components/SectionHeader'
import './team.css'

function TeamCard({ person }) {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <article className="team-card">
      <div className="avatar">
        {person.image && !imageFailed ? (
          <img
            src={person.image}
            alt={`${person.name} - IT Support Team`}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <>
            <span>{person.initials}</span>
            <div className="avatar-grid" />
          </>
        )}
      </div>
      <h3>{person.name}</h3>
      <ul className="team-skills" aria-label={`${person.name}'s skills`}>
        {person.skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
    </article>
  )
}

export default function TeamSection() {
  return (
    <section className="section team-section">
      <div className="container">
        <SectionHeader eyebrow="Our team" title="People behind dependable support" text="Our team brings a practical, customer-focused approach to every IT requirement." align="center" />
        <div className="team-grid">
          {team.map((person) => <TeamCard key={person.name} person={person} />)}
        </div>
      </div>
    </section>
  )
}
