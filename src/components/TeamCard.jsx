import "./TeamCard.css";

function TeamCard({ member }) {
  return (
    <div className="team-card">
      <div className="team-image-container">
        <img src={member.image} alt={member.name} className="team-img" />
        <div className="team-overlay">
          <p className="team-specialty">⭐ <strong>Specialty:</strong> {member.specialty}</p>
          <span className="team-exp">🎓 <strong>Experience:</strong> {member.experience}</span>
        </div>
      </div>
      <div className="team-info">
        <h3>{member.name}</h3>
        <span className="team-role">{member.role}</span>
        <p className="team-desc">{member.description}</p>
      </div>
    </div>
  );
}

export default TeamCard;
