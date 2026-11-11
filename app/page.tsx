import { Button } from "../components/base/buttons/button";
import {
  AppStoreButton,
  GooglePlayButton,
  GalaxyStoreButton,
} from "../components/base/buttons/app-store-buttons";
import { ShoppingDemo } from "../components/ShoppingDemo";
import { AfricaMap } from "../components/AfricaMap";
import { Signup } from "../components/Signup";
import { market } from "../lib/market";
import { MotionExperience } from "../components/MotionExperience";
import {
  BookmarkCheck,
  ListFilter,
  MapPin,
  ShoppingBag,
  Store,
  Tag,
} from "lucide-react";

const links = [
  ["Categories", "#discovery"],
  ["Why Uvali", "#how"],
  ["For retailers", "#retailer-section"],
];
const benefits = [
  {
    icon: Tag,
    title: "Relevant to you",
    body: "Choose your interests and market. Discover promotions across the categories you care about.",
  },
  {
    icon: ListFilter,
    title: "Clear offer details",
    body: "See the price, retailer, validity dates and conditions that help you decide whether an offer fits.",
  },
  {
    icon: BookmarkCheck,
    title: "Good finds, kept together",
    body: "Save offers you want to revisit, with optional updates planned to help you keep track.",
  },
] as const;

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Uvali home">
      <i style={{ background: market.mark }}>U</i>uvali<span>.</span>
    </a>
  );
}
export default function Page() {
  return (
    <>
      <MotionExperience />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <div className="nav">
          <Brand />
          <nav aria-label="Main navigation">
            {links.map(([label, url]) => (
              <a href={url} key={url}>
                {label}
              </a>
            ))}
          </nav>
          <Button asChild color="secondary">
            <a href="#access">Get early access</a>
          </Button>
        </div>
      </header>
      <main id="main">
        <ShoppingDemo />
        <section id="how" className="why-editorial">
          <div className="wrap">
            <div className="why-intro" data-reveal>
              <div>
                <small>02 / WHY UVALI</small>
                <h2>
                  More knowing.
                  <br />
                  Better shopping <mark>decisions.</mark>
                </h2>
                <p>
                  One upcoming app designed to make promotions easier to
                  discover, understand and keep track of.
                </p>
              </div>
              <div className="type-poster" aria-hidden>
                <span>KNOW</span>
                <span>MORE</span>
                <i>PAY LESS</i>
              </div>
            </div>
            <div className="benefit-list" data-reveal data-reveal-delay="1">
              {benefits.map(({ icon: BenefitIcon, title, body }, i) => {
                return (
                  <article key={title}>
                    <span className="benefit-number">0{i + 1}</span>
                    <BenefitIcon aria-hidden />
                    <div>
                      <h3>{title}</h3>
                      <p>{body}</p>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="offer-promise" data-reveal data-reveal-delay="2">
              <strong>Know the details before you buy.</strong>
              <p>
                We’re designing offers around clear sources, expiry information
                and retailer terms. The screens above illustrate that future
                experience.
              </p>
            </div>
          </div>
        </section>
        <section className="market-story" id="vision">
          <div className="wrap market-story__grid">
            <figure className="market-map" data-reveal>
              <AfricaMap treatment="launch" />
              <figcaption>A vision across African markets</figcaption>
            </figure>
            <div className="market-story__copy" data-reveal data-reveal-delay="1">
              <small>03 / AN AFRICAN SHOPPING STORY</small>
              <h2>Different markets. One reason to know more.</h2>
              <p>
                Our ambition is to bring promotions across African markets into
                one useful app, with offers relevant to your country, currency
                and interests.
              </p>
              <div className="market-start">
                <MapPin aria-hidden />
                <div>
                  <strong>Starting in South Africa</strong>
                  <p>
                    Additional markets, participating retailers and launch
                    dates will be announced as they’re confirmed.
                  </p>
                </div>
              </div>
              <Button asChild>
                <a href="#access">Be part of what’s coming</a>
              </Button>
            </div>
          </div>
        </section>
        <section id="access" className="access-stage">
          <div className="wrap access-shell">
            <div className="access-copy" data-reveal>
              <small>04 / EARLY ACCESS</small>
              <h2>Join early access.</h2>
              <p>
                Be among the first to hear when Uvali becomes available.
                Discover. Explore. Save. All built around the promotions that
                matter to you.
              </p>
              <div className="access-paths" aria-hidden>
                <span>
                  <ShoppingBag /> Shopper
                </span>
                <span>
                  <Store /> Retailer
                </span>
              </div>
            </div>
            <div className="access-form" data-reveal data-reveal-delay="1">
              <Signup />
              <div className="store-badges" aria-label="Future app availability">
                <GooglePlayButton />
                <AppStoreButton />
                <GalaxyStoreButton />
              </div>
              <p className="store-availability">
                Downloads will open after launch. Join early access for
                availability news.
              </p>
            </div>
          </div>
        </section>
        <section
          id="retailer-section"
          className="wrap retailer-invitation"
          data-reveal
        >
          <Store aria-hidden />
          <div>
            <small>FOR RETAILERS & BRANDS</small>
            <h3>Bring your promotions to interested shoppers.</h3>
            <p>
              Register your interest in sharing offers with Uvali’s future
              audience.
            </p>
          </div>
          <Button asChild color="secondary">
            <a href="#retailer-access">Register retailer interest</a>
          </Button>
        </section>
        <section className="wrap faq-section" data-reveal>
          <small>05 / A FEW THINGS TO KNOW</small>
          <h2>Before we launch.</h2>
          <div className="faq-grid">
            {[
            [
              "Is Uvali available yet?",
              "Uvali is in development. This landing page introduces the upcoming app. Join early access for launch news.",
            ],
            [
              "Which products and markets will Uvali cover?",
              "We’re planning a broad range of categories, from groceries and electronics to fashion and home products. South Africa is the intended starting market. Coverage and expansion will be announced as confirmed.",
            ],
            [
              "Are the promotions shown here real?",
              "The phone screens use illustrative offers, prices and retailers to show the planned experience. They cannot be redeemed.",
            ],
            [
              "How will I know whether an offer applies to me?",
              "We’re planning to show the offer source, applicable market, validity dates and retailer conditions so you can check the details before purchasing.",
            ],
            [
              "Where will I buy the products?",
              "Purchasing arrangements will depend on participating retailers and will be explained before launch. This page is for early access.",
            ],
            [
              "How can retailers get involved?",
              "Select “A retailer” in the early-access form and enter your store name and email. Retailer participation and affiliate relationships will be identified as they are confirmed.",
            ],
            ].map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <Brand />
        <span className="footer-location">
          <AfricaMap treatment="footer" />
          Always pay less by knowing more.
        </span>
        <a href="#home">Back to top</a>
      </footer>
    </>
  );
}
