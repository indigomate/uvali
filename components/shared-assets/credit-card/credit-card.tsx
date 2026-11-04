type CreditCardProps = {
  type?: "brand-dark";
  company?: string;
  cardNumber: string;
  cardHolder: string;
  cardExpiration: string;
};

export default function CreditCard({
  company = "Uvali",
  cardNumber,
  cardHolder,
  cardExpiration,
}: CreditCardProps) {
  const lastFour = cardNumber.replace(/\D/g, "").slice(-4);
  return (
    <div
      className="u-credit-card"
      role="img"
      aria-label={`${company} card ending in ${lastFour}, ${cardHolder}, expires ${cardExpiration}`}
    >
      <div className="credit-brand">
        {company}
        <span aria-hidden>◉</span>
      </div>
      <span className="credit-chip" aria-hidden />
      <div className="credit-number">•••• •••• •••• {lastFour}</div>
      <div className="credit-details">
        <span>{cardHolder}</span>
        <span>{cardExpiration}</span>
      </div>
    </div>
  );
}
