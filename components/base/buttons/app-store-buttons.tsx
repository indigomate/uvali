import Image from "next/image";

type StoreProps = { size?: "sm" | "md" | "lg"; href?: string };
function StoreBadge({
  name, icon, href, size = "md",
}: StoreProps & { name: string; icon: string }) {
  const content = <>
    <Image src={icon} width={32} height={32} alt="" className="store-icon"/>
    <span className="store-label">
      <small>{href ? "Download on" : "Planned for"}</small>
      <strong>{name}</strong>
    </span>
  </>;
  const classes = `store-badge store-badge--${size}`;
  return href ? <a className={classes} href={href} aria-label={`Download Uvali on ${name}`}>{content}</a>
    : <span className={classes} aria-label={`${name}: planned availability, download not yet available`}>{content}</span>;
}
export function GooglePlayButton(props: StoreProps) {
  return <StoreBadge {...props} name="Google Play" icon="/store-icons/googleplay.svg"/>;
}
export function AppStoreButton(props: StoreProps) {
  return <StoreBadge {...props} name="App Store" icon="/store-icons/apple.svg"/>;
}
export function GalaxyStoreButton(props: StoreProps) {
  return <StoreBadge {...props} name="Galaxy Store" icon="/store-icons/galaxystore.png"/>;
}
