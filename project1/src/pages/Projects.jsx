import { Link } from 'react-router-dom';

function Projects() {
  return (
    <section className="page-panel">
      <div className="section-header">
        <h2>Projects</h2>
        <Link to="/projects/2301" className="button-secondary">
          View project details
        </Link>
      </div>
      <p>Browse active workstreams and navigate directly to individual projects.</p>
    </section>
  );
}

export default Projects;
