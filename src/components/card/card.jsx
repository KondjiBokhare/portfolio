const Card = ({ title, description, tags = [] }) => {
  return (
    <article className="info-card">
      <h3>{title}</h3>
      <p>{description}</p>
      {tags.length > 0 && (
        <ul className="tag-list">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}
    </article>
  )
}

export default Card