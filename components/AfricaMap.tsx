type Treatment = "hero" | "margin" | "retailer" | "launch" | "footer";

export function AfricaMap({ treatment }: { treatment: Treatment }) {
  return <span aria-hidden="true" className={`africa-map map-${treatment}`} />;
}
