export default function ProjectCover({
  title,
  subtitle,
  detail,
  theme,
}) {
  return (
    <div
      className={`project-cover project-cover-${theme}`}
      role="img"
      aria-label={`${title}: ${subtitle}. ${detail}`}
    >
      <div className="project-cover-heading">
        <h4>{title}</h4>
        <p>{subtitle}</p>
      </div>
      <p className="project-cover-detail">{detail}</p>
    </div>
  );
}
