export default function ProjectCover({
  number,
  title,
  subtitle,
  detail,
  theme,
}) {
  return (
    <div
      className={`project-cover project-cover-${theme}`}
      role="img"
      aria-label={`${title}: ${subtitle}`}
    >
      <p className="project-cover-kicker">Selected work / {number}</p>
      <div className="project-cover-heading">
        <span className="project-cover-index">{number}</span>
        <h4>{title}</h4>
        <p>{subtitle}</p>
      </div>
      <div className="project-cover-footer">
        <span>{detail}</span>
        <span>ESME VERA</span>
      </div>
    </div>
  );
}
