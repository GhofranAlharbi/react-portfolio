const projects = [
  {
    title: "ElectroZone",
    desc: "An electronics e-commerce website with product pages and a clean UI.",
    tech: ["HTML", "CSS", "JavaScript", "PHP","Database"],
    
  },
  
  {
    title: "Dashboard (Power BI)",
    desc: "Data analysis dashboard with interactive visuals and insights.",
    tech: ["PowerBI",   "Data Analysis"],
   
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">Projects</h2>
      <p className="projects-subtitle">
        A selection of projects I’ve worked on during my studies and training.
      </p>

      <div className="projects-grid">
        {projects.map((p) => (
          <div className="project-card" key={p.title}>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.desc}</p>

            <div className="project-tech">
              {p.tech.map((t) => (
                <span className="tech-pill" key={t}>
                  {t}
                </span>
              ))}
            </div>

            
              
            
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
