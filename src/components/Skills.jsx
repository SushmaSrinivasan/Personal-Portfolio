import { FaTools } from "react-icons/fa";

function Skills() {
    return (
      <section id="skills">
        <h1><FaTools />Skills</h1>
        <div className="section-content">
        <p><strong>Frontend:</strong> React, JavaScript, HTML, CSS, Bootstrap</p>
        <p><strong>Backend:</strong> C#, .NET, ASP.NET Core, .NET MVC, EF Core</p>
        <p><strong>Database:</strong> SQL Server, MySQL, NoSQL, PostgreSQL</p>
        <p><strong>Tools:</strong> Git, GitHub, VS Code, Visual Studio, Postman, Swagger, MS SSMS</p>
        <p><strong>Testing:</strong> TDD, XUnit, Moq</p>
        <p><strong>Cloud and DevOps:</strong> Azure Functions, CI/CD pipelines, Azure SQL DB, Cosmos DB</p>
        </div>
      </section>
    );
  }

  
export default Skills;