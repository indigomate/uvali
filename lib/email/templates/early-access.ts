export type EarlyAccessRole = "consumer" | "merchant";

export interface EarlyAccessWelcomeInput {
  role: EarlyAccessRole;
  store?: string | null;
  appUrl?: string;
}

export interface RenderedEmail {
  template: "early_access_consumer_welcome" | "early_access_retailer_welcome";
  subject: string;
  preview: string;
  html: string;
  text: string;
}

const BRAND = {
  forest: "#063b2d",
  green: "#0b5d49",
  mint: "#c5f4d8",
  ivory: "#f7f2e8",
  ink: "#173d34",
  muted: "#58736b",
  yellow: "#ffbf16",
  red: "#e52b3e",
  blue: "#1746d1",
} as const;

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function normalizeAppUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.origin : "https://uvali.app";
  } catch {
    return "https://uvali.app";
  }
}

export function renderEarlyAccessWelcome(
  input: EarlyAccessWelcomeInput,
): RenderedEmail {
  const isRetailer = input.role === "merchant";
  const appUrl = normalizeAppUrl(input.appUrl ?? "https://uvali.app");
  const store = input.store?.trim() ? escapeHtml(input.store.trim()) : null;
  const greeting = isRetailer && store ? `Hi ${store} team,` : "Hi there,";

  const template = isRetailer
    ? "early_access_retailer_welcome"
    : "early_access_consumer_welcome";
  const subject = isRetailer
    ? `${input.store?.trim() || "Your store"} is on Uvali’s early-access list`
    : "You’re in — welcome to Uvali early access";
  const preview = isRetailer
    ? "Your retailer early-access request is confirmed."
    : "Your Uvali early-access request is confirmed.";
  const headline = isRetailer
    ? "YOUR STORE IS IN. LET’S GROW TOGETHER."
    : "YOU’RE IN. EARLY ACCESS IS CONFIRMED.";
  const introduction = isRetailer
    ? `${store ?? "Your store"} is now on Uvali’s retailer early-access list. We’re building a simpler way for South African retailers to put real promotions in front of nearby shoppers.`
    : "Your place on Uvali’s early-access list is confirmed. We’re building a simpler way for South Africans to discover real savings from trusted stores nearby.";
  const expectation = isRetailer
    ? "We’ll contact you before launch to confirm your business details and guide you through retailer onboarding."
    : "We’ll let you know when Uvali is ready, along with the most useful launch updates. No daily noise.";
  const benefits = isRetailer
    ? [
        ["01", "MORE VISIBILITY", "Help nearby shoppers discover your store."],
        ["02", "REAL PROMOTIONS", "Share useful offers without unnecessary complexity."],
        ["03", "EARLY ONBOARDING", "Help shape the retailer experience before launch."],
      ]
    : [
        ["01", "REAL SAVINGS", "Discover useful offers from trusted retailers."],
        ["02", "LOCAL DISCOVERY", "Find promotions from stores around you."],
        ["03", "LAUNCH UPDATES", "Be among the first to know when Uvali is ready."],
      ];

  const benefitCells = benefits
    .map(
      ([number, title, copy]) => `
        <td class="benefit" width="33.33%" valign="top" style="padding: 0 10px 24px;">
          <div style="width: 48px; height: 48px; line-height: 48px; margin: 0 0 14px; border-radius: 24px; background: ${BRAND.mint}; color: ${BRAND.forest}; font-family: Arial, sans-serif; font-size: 14px; font-weight: 800; text-align: center;">${number}</div>
          <div style="color: ${BRAND.forest}; font-family: 'Arial Narrow', Arial, sans-serif; font-size: 17px; line-height: 21px; font-weight: 800; letter-spacing: .4px;">${title}</div>
          <div style="padding-top: 8px; color: ${BRAND.ink}; font-family: Arial, sans-serif; font-size: 14px; line-height: 21px;">${copy}</div>
        </td>`,
    )
    .join("");

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="x-apple-disable-message-reformatting">
    <title>${escapeHtml(subject)}</title>
    <style>
      @media only screen and (max-width: 620px) {
        .email-shell { width: 100% !important; }
        .email-pad { padding-left: 24px !important; padding-right: 24px !important; }
        .headline { font-size: 38px !important; line-height: 40px !important; }
        .benefit { display: block !important; width: 100% !important; padding-left: 0 !important; padding-right: 0 !important; }
        .brand-tagline { display: none !important; }
      }
    </style>
  </head>
  <body style="margin: 0; padding: 0; background: ${BRAND.ivory};">
    <div style="display: none; max-height: 0; overflow: hidden; opacity: 0; color: transparent;">${escapeHtml(preview)}</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width: 100%; background: ${BRAND.ivory};">
      <tr>
        <td align="center" style="padding: 24px 12px;">
          <table class="email-shell" role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width: 600px; max-width: 600px; background: #ffffff; border-radius: 20px; overflow: hidden;">
            <tr>
              <td class="email-pad" style="padding: 24px 42px; background: ${BRAND.forest};">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td valign="middle">
                      <img src="${appUrl}/brand/uvali-mark.png" width="44" height="44" alt="Uvali" style="display: inline-block; width: 44px; height: 44px; vertical-align: middle; border: 0;">
                      <span style="padding-left: 9px; color: #ffffff; font-family: Arial, sans-serif; font-size: 30px; font-weight: 800; letter-spacing: -1px; vertical-align: middle;">uvali</span>
                    </td>
                    <td class="brand-tagline" align="right" valign="middle" style="color: #ffffff; font-family: Arial, sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 2px;">SAVE MORE&nbsp;&nbsp;|&nbsp;&nbsp;SHOP LOCAL</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding: 48px 42px 10px;">
                <div style="display: inline-block; padding: 10px 16px; border-radius: 999px; background: ${BRAND.mint}; color: ${BRAND.forest}; font-family: Arial, sans-serif; font-size: 12px; line-height: 16px; font-weight: 800; letter-spacing: 1.5px;">✓&nbsp;&nbsp;EARLY ACCESS CONFIRMED</div>
                <h1 class="headline" style="margin: 28px 0 24px; color: ${BRAND.forest}; font-family: Impact, 'Arial Narrow', Arial, sans-serif; font-size: 52px; line-height: 52px; font-weight: 800; letter-spacing: .2px;">${headline}</h1>
                <p style="margin: 0 0 12px; color: ${BRAND.ink}; font-family: Arial, sans-serif; font-size: 19px; line-height: 29px; font-weight: 700;">${greeting}</p>
                <p style="margin: 0; color: ${BRAND.ink}; font-family: Arial, sans-serif; font-size: 17px; line-height: 27px;">${introduction}</p>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding: 34px 32px 8px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>${benefitCells}</tr>
                </table>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding: 4px 42px 36px;">
                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td align="center" bgcolor="${BRAND.green}" style="border-radius: 12px;">
                      <a href="${appUrl}" style="display: inline-block; padding: 16px 26px; color: #ffffff; font-family: Arial, sans-serif; font-size: 15px; line-height: 20px; font-weight: 800; letter-spacing: .5px; text-decoration: none;">VISIT UVALI&nbsp;&nbsp;→</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding: 0 42px 38px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background: #edf8f1; border-radius: 14px;">
                  <tr>
                    <td style="padding: 24px;">
                      <div style="color: ${BRAND.forest}; font-family: Arial, sans-serif; font-size: 12px; line-height: 16px; font-weight: 800; letter-spacing: 1.4px;">WHAT TO EXPECT NEXT</div>
                      <div style="padding-top: 8px; color: ${BRAND.ink}; font-family: Arial, sans-serif; font-size: 15px; line-height: 23px;">${expectation}</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td class="email-pad" style="padding: 28px 42px; border-top: 1px solid #dce9e2; background: #ffffff;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td style="color: ${BRAND.muted}; font-family: Arial, sans-serif; font-size: 12px; line-height: 19px;">
                      Questions? Reply to this email and the Uvali team will help.<br>
                      You received this because you requested early access at <a href="${appUrl}" style="color: ${BRAND.green};">uvali.app</a>.
                    </td>
                  </tr>
                  <tr>
                    <td style="padding-top: 20px;">
                      <span style="display: inline-block; width: 28px; height: 5px; border-radius: 3px; background: ${BRAND.yellow};"></span>
                      <span style="display: inline-block; width: 28px; height: 5px; margin-left: 5px; border-radius: 3px; background: ${BRAND.red};"></span>
                      <span style="display: inline-block; width: 28px; height: 5px; margin-left: 5px; border-radius: 3px; background: ${BRAND.blue};"></span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = `${headline}\n\n${greeting}\n\n${introduction}\n\n${benefits
    .map(([, title, copy]) => `${title}\n${copy}`)
    .join("\n\n")}\n\nWhat to expect next\n${expectation}\n\nVisit Uvali: ${appUrl}\n\nQuestions? Reply to this email and the Uvali team will help.\nYou received this because you requested early access at uvali.app.`;

  return { template, subject, preview, html, text };
}
