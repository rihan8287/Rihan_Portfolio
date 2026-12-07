
const projects = [
  {
    category: "PAID ADVERTISING",
    title: "Meta Lead Generation Campaign",
    description:
      "Sample Facebook and Instagram campaign strategy for a local business.",
    result: "Campaign Planning"
  },
  {
    category: "AI VIDEO CREATION",
    title: "AI Model Product Advertisement",
    description:
      "Creative AI model promotional video for a clothing brand.",
    result: "Video Creative"
  },
  {
    category: "SOCIAL MEDIA",
    title: "Brand Social Media Management",
    description:
      "Sample monthly content planning and social media creative strategy.",
    result: "Content Strategy"
  },
  {
    category: "WEB DEVELOPMENT",
    title: "Business Website Design",
    description:
      "A professional website concept built for an online business.",
    result: "Website Design"
  }
];

export default function Portfolio() {
  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">MY RECENT WORK</p>
        <h1>Featured <span>Projects.</span></h1>
        <p>Some examples of my digital marketing capabilities.</p>
      </div>

      <div className="portfolio-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={project.title}>
            <div className={`project-visual visual-${index + 1}`}>
              <span>PROJECT 0{index + 1}</span>
              <div className="project-mark">
                {["M", "AI", "S", "W"][index]}
              </div>
            </div>

            <div className="project-info">
              <p className="eyebrow">{project.category}</p>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <span className="project-result">
                {project.result} ↗
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
