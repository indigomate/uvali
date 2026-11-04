import { useId } from "react";
export function ProductArt({
  category,
  name,
}: {
  category: string;
  name: string;
}) {
  const id = useId().replace(/:/g, "");
  const gradient = "url(#" + id + ")";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 160 120"
      width="100%"
      height="100%"
      className="product-art"
    >
      <defs>
        <linearGradient id={id} x2="1" y2=".8">
          <stop stopColor="#666e73" />
          <stop offset=".35" stopColor="#161d21" />
          <stop offset=".72" stopColor="#41494b" />
          <stop offset="1" stopColor="#0d1315" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="108" rx="43" ry="4" fill="#13231b" opacity=".12" />
      {name.includes("TV") ? (
        <g>
          <rect x="13" y="21" width="134" height="77" rx="3" fill={gradient} />
          <path d="M17 25h126v68H17z" fill="#84b8a4" />
          <path d="m17 83 38-29 25 18 35-38 28 26v33H17" fill="#3e786b" />
          <path d="m55 98-7 8m59-8 7 8" stroke="#283435" strokeWidth="4" />
        </g>
      ) : category === "Groceries" ? (
        <g transform="rotate(-7 80 60)">
          <path d="M48 12h61l6 91q-35 9-72 0z" fill="#af7955" />
          <path d="M48 12h61v9H48z" fill="#674735" />
          <path d="M46 45h65l2 39H44z" fill="#fff1d7" />
          <text
            x="79"
            y="60"
            fontSize="9"
            textAnchor="middle"
            letterSpacing="2"
          >
            UVALI
          </text>
          <text
            x="79"
            y="75"
            textAnchor="middle"
            fontWeight="bold"
            fontSize="13"
          >
            HOUSE BLEND
          </text>
        </g>
      ) : category === "Home" ? (
        <g>
          <path
            d="M80 75Q52 65 41 30q38 0 39 45M81 69q0-43 38-50-3 37-38 50M81 58Q63 29 77 7q23 21 4 51"
            fill="#377759"
          />
          <path d="M49 65h62l-9 37q-21 10-44 0z" fill="#bd8164" />
          <path d="M47 63h66v9H47z" fill="#d6a084" />
        </g>
      ) : (
        <g transform="rotate(10 80 60)">
          <path
            d="M38 72V57a42 43 0 0 1 84 0v15"
            fill="none"
            stroke={gradient}
            strokeWidth="11"
          />
          <path
            d="M39 56a41 42 0 0 1 82 0"
            fill="none"
            stroke="#87918f"
            strokeWidth="2"
          />
          {[32, 104].map((x) => (
            <g key={x}>
              <rect
                x={x}
                y="59"
                width="25"
                height="43"
                rx="11"
                fill={gradient}
              />
              <rect
                x={x + 5}
                y="63"
                width="14"
                height="35"
                rx="6"
                fill="#2e3536"
                stroke="#596064"
              />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
