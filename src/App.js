import React from 'react';
import './App.css';
import ProfileCard from './ProfileCard';

function App() {
  return (
    <div className="app-container">
      <h1>Our Team Members</h1>
      <div className="card-container">
        <ProfileCard
          name="Faisal Shahzad"
          title="Frontend Developer"
          description="Passionate about building beautiful, responsive web apps using React."
          image="https://via.placeholder.com/150"
        />
        <ProfileCard
          name="Hameed Khan"
          title="UI/UX Designer"
          description="Designs user-friendly interfaces that improve user experience."
          image="https://via.placeholder.com/150"
        />
        <ProfileCard
          name="Hanan Shahzad"
          title="Backend Developer"
          description="Loves working with APIs and server-side logic using Node.js."
          image="https://via.placeholder.com/150"
        />
      </div>
    </div>
  );
}

export default App;

