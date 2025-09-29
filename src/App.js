import React from "react";
import { DiJava, DiReact, DiMysql, DiMongodb } from "react-icons/di";
import { SiSpringboot, SiHibernate, SiAmazon, SiPostman, SiGit } from "react-icons/si";

const portfolioData = {
  name: "Karthikeyan S",
  location: "Bangalore, India",
  phone: "+91 9789504624",
  email: "karthikeyansivarajofficial@gmail.com",
  linkedin: "https://linkedin.com/in/yourprofile",
  summary: `Certified IT Professional and Engineering Graduate with PG-DAC from CDAC. Skilled in Java and Full-Stack Development, experienced in Spring, Spring Boot, Hibernate, React.js, MySQL, MongoDB, and RESTful API development. Certified AWS Solutions Architect with cloud deployment and agile methodology experience.`,
  projects: [
    {
      name: "E-Learning Hub",
      date: "Dec 2024 – Feb 2025",
      desc: "Developed a secure learning platform with role-based access controls for Admin, Instructor, and Student using Java, Spring Boot, MySQL, and React.js. Implemented authentication, quizzes, and an interactive UI."
    },
    {
      name: "E-Commerce Platform",
      date: "Jul 2024 – Sep 2024",
      desc: "Built a full-featured multi-vendor e-commerce website with product management, order processing, and payment integration using Java, Spring Boot, React.js, and MySQL."
    }
  ],
  education: [
    "PG-DAC, CDAC",
    "Bachelor of Engineering in Computer Science"
  ],
  certifications: [
    "AWS Solutions Architect"
  ]
};

const skillsWithIcons = [
  { name: "Java", icon: <DiJava size={40} color="#5382a1" /> },
  { name: "Spring Boot", icon: <SiSpringboot size={40} color="#6db33f" /> },
  { name: "Hibernate", icon: <SiHibernate size={40} color="#59666c" /> },
  { name: "React.js", icon: <DiReact size={40} color="#61dafb" /> },
  { name: "MySQL", icon: <DiMysql size={40} color="#4479a1" /> },
  { name: "MongoDB", icon: <DiMongodb size={40} color="#4db33d" /> },
  { name: "Postman", icon: <SiPostman size={40} color="#ff6c37" /> },
  { name: "Git", icon: <SiGit size={40} color="#f05032" /> },
  { name: "AWS", icon: <SiAmazon size={40} color="#ff9900" /> },
];


function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", maxWidth: 900, margin: "auto", padding: 20 }}>
      <header style={{ textAlign: "center", marginBottom: 40 }}>
        <h1>{portfolioData.name}</h1>
        <p>{portfolioData.location}</p>
        <p>Phone: {portfolioData.phone} | Email: {portfolioData.email}</p>
        <p><a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn Profile</a></p>
      </header>

      <section>
        <h2>Professional Summary</h2>
        <p>{portfolioData.summary}</p>
      </section>

      
      <section>
        <h2>Skills</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 30 }}>
         {skillsWithIcons.map(({ name, icon }) => (
           <div key={name} style={{ textAlign: "center", width: 100 }}>
            {icon}
            <p>{name}</p>
          </div>
        ))}
      </div>
      </section>

      <section>
        <h2>Projects</h2>
        {portfolioData.projects.map(({name, date, desc}) => (
          <div key={name} style={{ marginBottom: 20 }}>
            <h3>{name}</h3>
            <small>{date}</small>
            <p>{desc}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Education</h2>
        <ul>
          {portfolioData.education.map((edu, i) => <li key={i}>{edu}</li>)}
        </ul>
      </section>

      <section>
        <h2>Certifications</h2>
        <ul>
          {portfolioData.certifications.map((cert, i) => <li key={i}>{cert}</li>)}
        </ul>
      </section>

      <footer style={{ marginTop: 40, textAlign: "center", fontSize: 12 }}>
        <p>© {new Date().getFullYear()} {portfolioData.name}</p>
      </footer>
    </div>
  );
}

export default App;
