type RatingBadgeProps = {
  rating: number;
  title: string;
  subtitle: string;
  sourceUrl: string;
};

export function RatingBadge({
  rating,
  title,
  subtitle,
  sourceUrl,
}: RatingBadgeProps) {
  const score = Math.max(0, Math.min(5, rating));
  return (
    <a className="u-rating-badge" href={sourceUrl}>
      <span className="rating-stars" aria-label={`${score} out of 5 stars`}>
        <span aria-hidden>☆☆☆☆☆</span>
        <span
          className="rating-fill"
          aria-hidden
          style={{ width: `${(score / 5) * 100}%` }}
        >
          ★★★★★
        </span>
      </span>
      <strong>{title}</strong>
      <span>{subtitle}</span>
    </a>
  );
}
