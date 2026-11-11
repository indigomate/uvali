import Image from "next/image";
import { ArrowUpRight, BadgePercent } from "lucide-react";
import { money } from "../lib/market";
import { categories, previewPromotions } from "../lib/promotions";

const featuredCategories = [
  {
    category: categories[1],
    image: "/phones/headphones.webp",
    alt: "Black over-ear wireless headphones",
    className: "category-feature--tech",
  },
  {
    category: categories[0],
    image: "/phones/groceries.webp",
    alt: "A grocery bag with fruit, vegetables and pantry essentials",
    className: "category-feature--groceries",
  },
  {
    category: categories[2],
    image: "/phones/fashion-hoodie.webp",
    alt: "Dark charcoal pullover hoodie",
    className: "category-feature--fashion",
  },
];

export function Discovery() {
  return (
    <section id="discovery" className="editorial-discovery">
      <div className="wrap">
        <div className="editorial-heading" data-reveal>
          <div>
            <small>01 / PLANNED CATEGORIES</small>
            <h2>
              Promotions for the things <mark>you buy.</mark>
            </h2>
          </div>
          <p>
            From everyday essentials to your next big purchase. We’re building
            Uvali to bring relevant promotions together across these
            categories.
          </p>
        </div>

        <div className="category-mosaic" data-reveal data-reveal-delay="1">
          {featuredCategories.map(({ category, image, alt, className }) => (
            <article className={`category-feature ${className}`} key={category.name}>
              <Image
                src={image}
                alt={alt}
                width={620}
                height={540}
                sizes="(max-width: 700px) 92vw, 42vw"
                loading="eager"
              />
              <div className="category-feature__label">
                <span>{category.symbol}</span>
                <h3>{category.name}</h3>
                <ArrowUpRight aria-hidden />
              </div>
            </article>
          ))}

          <div className="category-index" aria-label="More planned categories">
            {categories.slice(3).map((category) => (
              <div key={category.name}>
                <i style={{ background: category.tint }} aria-hidden>
                  {category.symbol}
                </i>
                <span>
                  <strong>{category.name}</strong>
                  <small>{category.description}</small>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="deal-rail"
          aria-label="Illustrative promotion preview"
          data-reveal
          data-reveal-delay="2"
        >
          <div className="deal-rail__intro">
            <BadgePercent aria-hidden />
            <span>
              <strong>Live deals preview</strong>
              <small>The kinds of offers we’re designing Uvali to surface.</small>
            </span>
          </div>
          <div className="deal-rail__items">
            {previewPromotions.map((promotion) => (
              <div className="deal-chip" key={promotion.id}>
                <Image
                  src={promotion.image}
                  alt=""
                  width={76}
                  height={64}
                  sizes="76px"
                  loading="eager"
                />
                <span>
                  <strong>{promotion.name}</strong>
                  <small>
                    {money(promotion.price)} · <b>Preview</b>
                  </small>
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="coverage-note">
          Illustrative promotions only. Category and retailer coverage will be
          confirmed as we prepare to launch.
        </p>
      </div>
    </section>
  );
}
