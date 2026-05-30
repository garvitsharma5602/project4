import { useParams } from 'react-router-dom';

function ProjectDetails() {
  const { id } = useParams();

  return (
    <section className="page-panel">
      <h2>Project {id}</h2>
      <p>This page shows detailed progress, milestones, and timelines for project {id}.</p>
    </section>
  );
}

export default ProjectDetails;
