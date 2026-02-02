import { FaBriefcase } from "react-icons/fa";

function Projects() {
  return (
    <section id="projects">
        <div className="section-content">
      <h1 className="section-title">
        <FaBriefcase /> Projects
      </h1>

      <div className="projects-grid">
        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>
            Built using React and Vite. A personal portfolio to showcase my
            skills, projects, and experience.
          </p>
          <span>React • Vite • CSS</span>
        </div>

        <div className="project-card">
          <h3>Lexicon APL Matchmaking System</h3>
          <p>
            Full-stack application built using C# .NET, EF Core, ASP .NET MVC
            and SQL Server with complete CRUD functionality.
          </p>
          <span>C# • .NET • EF Core • SQL Server</span>
        </div>
      </div></div>
    </section>
  );
}

export default Projects;
