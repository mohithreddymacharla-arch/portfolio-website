import "./App.css";

function App() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "Modern full stack portfolio using React and Node.js",
      github: "https://github.com/"
    },
    {
      title: "Digital Hygiene Scorecard",
      description: "Desktop app to track cybersecurity habits",
      github: "https://github.com/"
    },
    {
      title: "Network Simulation",
      description: "Cisco Packet Tracer networking project",
      github: "https://github.com/"
    }
  ];

  return (
    <div className="app">

      <nav className="navbar">
        <h2>Mohith</h2>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/">Projects</a>
          <a href="/">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <h1>Hi, I'm Mohith 👋</h1>

        <p>
          Full Stack Developer | Computer Science Engineer
        </p>

        <button>View Projects</button>
      </section>

      <section className="projects">

        <h2>My Projects</h2>

        <div className="project-grid">

          {projects.map((project, index) => (
            <div className="card" key={index}>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <a href={project.github}>
                GitHub →
              </a>

            </div>
          ))}

        </div>
      </section>

    </div>
  );
}

export default App;