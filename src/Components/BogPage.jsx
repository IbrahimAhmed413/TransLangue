import "../Styles/BogPage.css"
import React from "react";

const boardMembers = [
  {
    name: "John Doe",
    role: "Chairman",
    image: "https://via.placeholder.com/200",
    description:
      "John has over 20 years of leadership experience in education and management.",
  },
  {
    name: "Jane Smith",
    role: "Vice Chair",
    image: "https://via.placeholder.com/200",
    description:
      "Jane specializes in policy development and student welfare programs.",
  },
  {
    name: "Michael Johnson",
    role: "Treasurer",
    image: "https://via.placeholder.com/200",
    description:
      "Michael ensures financial transparency and sustainability for the institution.",
  },
  {
    name: "Emily Brown",
    role: "Member",
    image: "https://via.placeholder.com/200",
    description:
      "Emily brings expertise in curriculum design and teacher training.",
  },
   {
    name: "John Doe",
    role: "Chairman",
    image: "https://via.placeholder.com/200",
    description:
      "John has over 20 years of leadership experience in education and management.",
  },
  {
    name: "Jane Smith",
    role: "Vice Chair",
    image: "https://via.placeholder.com/200",
    description:
      "Jane specializes in policy development and student welfare programs.",
  },
  {
    name: "Michael Johnson",
    role: "Treasurer",
    image: "https://via.placeholder.com/200",
    description:
      "Michael ensures financial transparency and sustainability for the institution.",
  },
  {
    name: "Emily Brown",
    role: "Member",
    image: "https://via.placeholder.com/200",
    description:
      "Emily brings expertise in curriculum design and teacher training.",
  },
];

const BOG = () => {
  return (
    <div className="bog-container">
      <h1 className="bog-title">Board of Governors</h1>
      <div className="bog-grid">
        {boardMembers.map((member, index) => (
          <div className="bog-card" key={index}>
            <img src={member.image} alt={member.name} className="bog-image" />
            <h2 className="bog-name">{member.name}</h2>
            <h3 className="bog-role">{member.role}</h3>
            <p className="bog-description">{member.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BOG;
