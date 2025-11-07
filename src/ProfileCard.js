import React from 'react';
import './App.css';

function ProfileCard({ name, title, description, image }) {
  return (
    <div className="profile-card">
      <img src={image} alt={name} className="profile-image" />
      <h2>{name}</h2>
      <h4>{title}</h4>
      <p>{description}</p>
      <button className="profile-btn">Follow</button>
    </div>
  );
}

export default ProfileCard;
