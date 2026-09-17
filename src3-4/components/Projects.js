function Projects() {
  const projectList = ["React Todo App", "Vue.js Blog", "HTML/CSS 포트폴리오"];

  return (
    <section id="projects">
      <h2>💻 프로젝트</h2>
      <ul>
        {projectList.map((project, index) => (
          <li key={index}>{project}</li>
        ))}
      </ul>
    </section>
  );
}

export default Projects;
