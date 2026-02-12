import React from 'react';
function TeamMemberCard({ member }) {
  return (
    <div className="team-member-card">
      <img src={member.photo} alt={`${member.name}'s photo`} className="member-photo" />
      <h2 className="member-name">{member.name}</h2>
      <p className="member-role">{member.role}</p>
      <p className="member-bio">{member.bio}</p>
    </div>
  );
}