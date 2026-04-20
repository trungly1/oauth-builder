import { useState, useEffect, useCallback } from "react";
import KSeriesOAuthBuilder from "./KSeriesBuilder.jsx";
import LSeriesOAuthBuilder from "./LSeriesBuilder.jsx";

const PRODUCTS = {
  "k-series": { label: "K-Series", color: "#a78bfa", Component: KSeriesOAuthBuilder },
  "l-series": { label: "L-Series", color: "#34d399", Component: LSeriesOAuthBuilder },
};

function getHashRoute() {
  const hash = window.location.hash.replace("#/", "").replace("#", "");
  return PRODUCTS[hash] ? hash : "k-series";
}

export default function App() {
  const [route, setRoute] = useState(getHashRoute);

  useEffect(() => {
    const onHash = () => setRoute(getHashRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = useCallback((key) => {
    window.location.hash = `#/${key}`;
  }, []);

  const { Component } = PRODUCTS[route];

  return (
    <div>
      {/* Product Switcher */}
      <nav style={navStyles.bar}>
        <div style={navStyles.inner}>
          <span style={navStyles.logo}>Lightspeed OAuth 2.0 Builder</span>
          <div style={navStyles.pills}>
            {Object.entries(PRODUCTS).map(([key, { label, color }]) => (
              <button
                key={key}
                onClick={() => navigate(key)}
                style={{
                  ...navStyles.pill,
                  ...(route === key
                    ? { color, background: `${color}18`, boxShadow: `0 0 0 1px ${color}40` }
                    : {}),
                }}
              >
                <span style={{ ...navStyles.dot, background: route === key ? color : "#52525b" }} />
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Active Tool */}
      <Component onNavigate={navigate} />
    </div>
  );
}

const navStyles = {
  bar: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "rgba(10,10,15,0.85)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    padding: "0 16px",
  },
  inner: {
    maxWidth: "780px",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: "48px",
    gap: "12px",
    flexWrap: "wrap",
  },
  logo: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#71717a",
    fontFamily: "'IBM Plex Sans', -apple-system, sans-serif",
    whiteSpace: "nowrap",
  },
  pills: {
    display: "flex",
    gap: "4px",
    background: "rgba(255,255,255,0.03)",
    borderRadius: "8px",
    padding: "3px",
  },
  pill: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "13px",
    fontWeight: 500,
    color: "#71717a",
    background: "transparent",
    border: "none",
    borderRadius: "6px",
    padding: "6px 14px",
    cursor: "pointer",
    transition: "all 0.15s",
    fontFamily: "'IBM Plex Sans', -apple-system, sans-serif",
  },
  dot: {
    display: "inline-block",
    width: "7px",
    height: "7px",
    borderRadius: "50%",
  },
};
