function ResourceCard({ resource }) {
  return (
    <article className="resource-card">
      <h3>
        <a href={resource.url} target="_blank" rel="noreferrer">
          {resource.title}
        </a>
      </h3>
      <span className="tag">{resource.tag}</span>
    </article>
  );
}

export default ResourceCard;