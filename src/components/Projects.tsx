import Image from "next/image";

const projects = [
  {
    type: "ACADEMIC PROJECT · IN DEVELOPMENT",
    title: "Afterdark",
    description:
      "A book discovery web application developed as a joint project for the Design and Backend subjects, combining interface design with backend functionality.",
    image: "/projects/afterdark.png",
    stack: ["PHP", "MySQL", "JavaScript"]
  },
  {
    type: "ACADEMIC PROJECT · IN DEVELOPMENT",
    title: "Commons",
    description:
      "A community platform for sharing and lending objects locally, encouraging reuse, collaboration and connections between neighbours.",
    image: "/projects/commons.png",
    stack: ["To be determined"]
  },
  {
    type: "UPCOMING PROJECT",
    title: "Coming soon",
    description: "Another project is currently taking shape.",
    image: "/projects/coming-soon-small.png",
    stack: []
  },
];

export default function Projects() {
  return (
    <section className="section container" id="projects">
      <div className="section-heading">
        <div>
          <span className="eyebrow">PROJECTS</span>
          <h2>
            <span className="text-gradient">What I&apos;ve been working on</span>
          </h2>
        </div>

        <p className="section-intro">
          A selection of projects that reflect what I&apos;ve been learning,
          building and exploring.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="panel project-card" key={project.title}>
            <div className="project-art">
              <Image
                src={project.image}
                alt={`${project.title} project illustration`}
                fill
                className="project-image"
              />
            </div>

            <div className="project-content">
              <span className="eyebrow project-type">
                {project.type}
              </span>

              <h3>{project.title}</h3>

              <p className="muted">{project.description}</p>

              <div className="project-stack">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}