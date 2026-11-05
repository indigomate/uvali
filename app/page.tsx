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

const links = [
  ["Categories", "#discovery"],
  ["Why Uvali", "#how"],
  ["For retailers", "#retailer-section"],
];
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
        <section id="how" className="wrap rule atlas-section">
          <AfricaMap treatment="margin" />
          <small>02 / WHY UVALI</small>
          <h2>
            More knowing.
            <br />
            Better shopping decisions.
          </h2>
          <p>
            One upcoming app designed to make promotions easier to discover,
            understand and keep track of.
          </p>
          <div className="steps">
            {[
              [
                "Relevant to you",
                "Choose your interests and market. Discover promotions across the categories you care about.",
              ],
              [
                "Clear offer details",
                "See the price, retailer, validity dates and conditions that help you decide whether an offer fits.",
              ],
              [
                "Good finds, kept together",
                "Save offers you want to revisit, with optional updates planned to help you keep track.",
              ],
            ].map(([title, body], i) => (
              <div key={title}>
                <small>0{i + 1} /</small>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <div className="offer-promise">
            <strong>Know the details before you buy.</strong>
            <p>
              We’re designing offers around clear sources, expiry information
              and retailer terms. The screens above illustrate that future
              experience.
            </p>
          </div>
        </section>
        <section className="dark atlas-section" id="vision">
          <div className="wrap split">
            <figure className="launch-atlas">
              <AfricaMap treatment="launch" />
              <figcaption>A vision across African markets</figcaption>
            </figure>
            <div>
              <small>03 / AN AFRICAN SHOPPING STORY</small>
              <h2>
                Different markets.
                <br />
                One reason to know more.
              </h2>
              <p>
                Our ambition is to bring promotions across African markets into
                one useful app, with offers relevant to your country, currency
                and interests.
              </p>
              <p>
                We’re preparing to start in South Africa. Additional markets,
                participating retailers and launch dates will be announced as
                they’re confirmed.
              </p>
              <Button asChild>
                <a href="#access">Be part of what’s coming</a>
              </Button>
            </div>
          </div>
        </section>
        <section id="access" className="wrap split">
          <div>
            <small>04 / EARLY ACCESS</small>
            <h2>Be ready for your next good deal.</h2>
            <p>
              Join the launch list and be among the first to hear when Uvali
              becomes available.
            </p>
            <p>
              Discover. Explore. Save. All built around the promotions that
              matter to you.
            </p>
          </div>
          <div>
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
        </section>
        <section
          id="retailer-section"
          className="wrap rule retailer-invitation"
        >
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
        <section className="wrap rule prose">
          <small>05 / A FEW THINGS TO KNOW</small>
          <h2>Before we launch.</h2>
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
