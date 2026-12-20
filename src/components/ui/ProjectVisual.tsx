import type { ProjectKind } from "../../data/content";
import { Bird } from "./Icons";

const WAVE_BARS = [
  28, 46, 72, 40, 88, 56, 34, 66, 92, 50, 24, 60, 84, 38, 70, 52,
  30, 90, 62, 44, 76, 34, 58, 48, 86, 42, 64, 32, 78, 46, 68, 36,
];

const FORECAST = [
  { day: "Mon", temp: 29, bar: 70 },
  { day: "Tue", temp: 31, bar: 88 },
  { day: "Wed", temp: 30, bar: 80 },
  { day: "Thu", temp: 28, bar: 62 },
];

function WeatherIcon() {
  return (
    <svg viewBox="0 0 100 100" className="pv-weather-icon" aria-hidden="true">
      <circle cx="64" cy="34" r="15" fill="#ffcf85" opacity="0.95" />
      <circle cx="64" cy="34" r="22" fill="#ffcf85" opacity="0.18" />
      <path
        d="M27 70c-9 0-15-6-15-14 0-8 6-14 14-14 3-10 12-17 23-17 13 0 23 9 25 21 8 1 14 7 14 15 0 6-4 9-10 9H27Z"
        fill="rgba(255,255,255,0.92)"
      />
      <path
        d="M31 70h44c5 0 8 3 8 7 0 3-2 6-6 6H38c-4 0-7-2-7-6v-7Z"
        fill="rgba(210,228,245,0.9)"
      />
    </svg>
  );
}

export default function ProjectVisual({ kind }: { kind: ProjectKind }) {
  if (kind === "ecommerce") {
    return (
      <div className="pv pv-shop" aria-hidden="true">
        <div className="pv-browser">
          <div className="pv-browser-bar">
            <span className="pv-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="pv-url">forma.store / new-arrivals</span>
          </div>
          <div className="pv-shop-body">
            <div className="pv-shop-nav">
              <span className="pv-shop-logo">FORMA</span>
              <span className="pv-shop-links">
                <i />
                <i />
                <i />
              </span>
              <span className="pv-shop-cart">CART · 3</span>
            </div>
            <div className="pv-shop-hero">
              <div className="pv-shop-copy">
                <span className="pv-kicker">SS / 26 COLLECTION</span>
                <strong>
                  Quiet
                  <br />
                  luxury,
                  <br />
                  <em>redefined.</em>
                </strong>
                <span className="pv-shop-btn">Explore →</span>
              </div>
              <div className="pv-shop-art" />
            </div>
            <div className="pv-shop-grid">
              {[
                { bg: "linear-gradient(140deg,#d7b592,#a56a4c)", price: "$84" },
                { bg: "linear-gradient(140deg,#3c4a57,#1f2830)", price: "$112" },
                { bg: "linear-gradient(140deg,#e4d5bd,#b69c7a)", price: "$68" },
              ].map((p, i) => (
                <div key={i} className="pv-prod">
                  <div className="pv-prod-swatch" style={{ background: p.bg }} />
                  <div className="pv-prod-line" />
                  <div className="pv-prod-row">
                    <span />
                    <b>{p.price}</b>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "weather") {
    return (
      <div className="pv pv-weather" aria-hidden="true">
        <div className="pv-sun-glow" />
        <div className="pv-weather-card">
          <div className="pv-weather-top">
            <div>
              <div className="pv-weather-city">CHENNAI, IN</div>
              <div className="pv-temp">
                28<sup>°</sup>
              </div>
              <div className="pv-cond">Partly cloudy · H 32° L 24°</div>
            </div>
            <WeatherIcon />
          </div>
          <div className="pv-forecast">
            {FORECAST.map((f) => (
              <div key={f.day} className="pv-fc">
                <span>{f.day}</span>
                <span className="pv-fc-bar">
                  <i style={{ width: `${f.bar}%` }} />
                </span>
                <b>{f.temp}°</b>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (kind === "dessert") {
    return (
      <div className="pv pv-dessert" aria-hidden="true">
        <div className="pv-dessert-title">Desserts</div>
        <div className="pv-dessert-sub">small batch · made fresh</div>
        <div className="pv-cards">
          <div className="pv-pcard pv-pcard-a">
            <div className="pv-cake" />
            <span className="pv-pname">Berry Cloud</span>
            <span className="pv-pprice">$12 · Add to cart</span>
          </div>
          <div className="pv-pcard pv-pcard-b">
            <div className="pv-cake" />
            <span className="pv-pname">Cocoa Velvet</span>
            <span className="pv-pprice">$14 · Add to cart</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pv pv-bird" aria-hidden="true">
      <div className="pv-spec-grid" />
      <div className="pv-bird-top">
        <span className="pv-kicker-green">AUDIO → SPECIES</span>
        <Bird className="pv-bird-icon" />
      </div>
      <div className="pv-wave">
        {WAVE_BARS.map((h, i) => (
          <span
            key={i}
            style={{
              height: `${h}%`,
              animationDelay: `${(i % 9) * 0.14}s`,
            }}
          />
        ))}
      </div>
      <div className="pv-bird-panel">
        <div className="pv-step">
          <i />
          <span>Feature extraction</span>
          <b>01</b>
        </div>
        <div className="pv-step">
          <i />
          <span>Model inference</span>
          <b>02</b>
        </div>
        <div className="pv-step">
          <i />
          <span>Species prediction</span>
          <b>03</b>
        </div>
      </div>
    </div>
  );
}
