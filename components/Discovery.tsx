import { categories } from "../lib/promotions";
import { AfricaMap } from "./AfricaMap";

export function Discovery() {
  return (
    <section id="discovery" className="wrap atlas-section">
      <AfricaMap treatment="margin" />
      <small>01 / PLANNED CATEGORIES</small>
      <h2>Promotions for the things you buy.</h2>
      <p>
        From everyday essentials to your next big purchase. We’re building Uvali
        to bring relevant promotions together across these categories.
      </p>
      <div className="category-cards">
        {categories.map((c) => (
          <article className="category-card" key={c.name}>
            <i aria-hidden style={{ background: c.tint }}>
              {c.symbol}
            </i>
            <strong>{c.name}</strong>
            <small>{c.description}</small>
          </article>
        ))}
      </div>
      <p className="coverage-note">
        Category and retailer coverage will be confirmed as we prepare to
        launch.
      </p>
    </section>
  );
}
