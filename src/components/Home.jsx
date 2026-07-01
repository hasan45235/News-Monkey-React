import React, { Component } from "react";

// Gradient Button
const GradientBtn = ({ href, children, icon }) => (
  <a
    href={href}
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "14px 32px",
      borderRadius: 50,
      fontWeight: 600,
      fontSize: "1rem",
      textDecoration: "none",
      color: "#fff",
      background: "linear-gradient(135deg, #10b981, #34d399, #14b8a6)",
      backgroundSize: "200% 200%",
      backgroundPosition: "0% 0%",
      boxShadow: "0 4px 24px rgba(16, 185, 129, 0.3)",
      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    }}
    onMouseEnter={(e) => {
      e.target.style.backgroundPosition = "100% 100%";
      e.target.style.transform = "translateY(-3px)";
      e.target.style.boxShadow = "0 8px 36px rgba(52, 211, 153, 0.45)";
    }}
    onMouseLeave={(e) => {
      e.target.style.backgroundPosition = "0% 0%";
      e.target.style.transform = "translateY(0)";
      e.target.style.boxShadow = "0 4px 24px rgba(16, 185, 129, 0.3)";
    }}
  >
    {children}
    {icon && <i className={`fa-solid ${icon}`} style={{ fontSize: "0.85rem" }} />}
  </a>
);

// Stat Card
const StatCard = ({ icon, value, label, gradientFrom, gradientTo }) => (
  <div
    className="stat-card"
    style={{
      background: "rgba(13, 31, 23, 0.55)",
      backdropFilter: "blur(16px)",
      border: "1px solid rgba(16, 185, 129, 0.1)",
      borderRadius: 20,
      padding: "30px 24px",
      textAlign: "center",
      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
    }}
  >
    <div
      style={{
        width: 56,
        height: 56,
        borderRadius: 16,
        background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 16px",
        fontSize: "1.5rem",
        color: "#fff",
      }}
    >
      <i className={`fa-solid ${icon}`} />
    </div>
    <h3
      style={{
        fontSize: "2.2rem",
        fontWeight: 800,
        background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        margin: "0 0 6px",
      }}
    >
      {value}
    </h3>
    <p style={{ color: "#94a3b8", margin: 0, fontSize: "0.9rem" }}>{label}</p>
  </div>
);

// Category Card
const CategoryCard = ({ icon, name, color, path }) => (
  <a
    href={path}
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 12,
      padding: "28px 16px",
      borderRadius: 20,
      background: "rgba(13, 31, 23, 0.45)",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(16, 185, 129, 0.07)",
      textDecoration: "none",
      transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
      cursor: "pointer",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-8px)";
      e.currentTarget.style.borderColor = color;
      e.currentTarget.style.boxShadow = `0 16px 44px ${color}1a`;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.borderColor = "rgba(16, 185, 129, 0.07)";
      e.currentTarget.style.boxShadow = "none";
    }}
  >
    <div
      style={{
        width: 52,
        height: 52,
        borderRadius: 14,
        background: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.3rem",
        color: "#fff",
      }}
    >
      <i className={`fa-solid ${icon}`} />
    </div>
    <span style={{ color: "#e2e8f0", fontWeight: 600, fontSize: "0.9rem" }}>{name}</span>
  </a>
);

export default class Home extends Component {
  constructor() {
    super();
    document.title = "News Monkey — Stay Informed";
  }

  componentDidMount = () => {
    const steps = [10, 30, 50, 80, 100];
    const delays = [200, 400, 500, 700, 800];
    steps.forEach((p, i) => {
      setTimeout(() => this.props.setProgress(p), delays[i]);
    });
  };

  render() {
    const categories = [
      { icon: "fa-globe", name: "All News", color: "#10b981", path: "/general" },
      { icon: "fa-briefcase", name: "Business", color: "#f59e0b", path: "/business" },
      { icon: "fa-heart-pulse", name: "Health", color: "#f43f5e", path: "/health" },
      { icon: "fa-futbol", name: "Sports", color: "#8b5cf6", path: "/sports" },
      { icon: "fa-microchip", name: "Technology", color: "#06b6d4", path: "/technology" },
      { icon: "fa-flask", name: "Science", color: "#f97316", path: "/science" },
      { icon: "fa-film", name: "Entertainment", color: "#ec4899", path: "/entertainment" },
    ];

    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #0a1628 0%, #0d1f17 100%)", overflow: "hidden" }}>
        {/* HERO SECTION */}
        <section
          style={{
            padding: "120px 24px 100px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Animated background blobs */}
          <div
            style={{
              position: "absolute",
              top: "-20%",
              left: "-10%",
              width: 500,
              height: 500,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(16,185,129,0.18), transparent 70%)",
              filter: "blur(60px)",
              animation: "float 8s ease-in-out infinite",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-20%",
              right: "-10%",
              width: 400,
              height: 400,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(20,184,166,0.15), transparent 70%)",
              filter: "blur(60px)",
              animation: "float 10s ease-in-out infinite reverse",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "40%",
              left: "30%",
              width: 300,
              height: 300,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(52,211,153,0.08), transparent 70%)",
              filter: "blur(50px)",
              animation: "float 9s ease-in-out infinite",
            }}
          />

          <div
            style={{
              maxWidth: 900,
              margin: "0 auto",
              textAlign: "center",
              position: "relative",
              zIndex: 1,
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "6px 18px",
                borderRadius: 50,
                background: "rgba(16, 185, 129, 0.12)",
                color: "#6ee7b7",
                fontSize: "0.85rem",
                fontWeight: 600,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                marginBottom: 20,
                border: "1px solid rgba(16,185,129,0.15)",
              }}
            >
              📰 Your Daily News Hub
            </span>

            <h1
              style={{
                fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
                fontWeight: 800,
                lineHeight: 1.15,
                margin: "0 0 20px",
                background: "linear-gradient(135deg, #e2e8f0 0%, #6ee7b7 40%, #34d399 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Stay Ahead with
              <br />
              Real-Time News
            </h1>

            <p
              style={{
                color: "#94a3b8",
                fontSize: "1.15rem",
                lineHeight: 1.7,
                maxWidth: 650,
                margin: "0 auto 36px",
              }}
            >
              From breaking headlines to in-depth stories — News Monkey delivers the
              latest updates across politics, tech, business, sports, and more. Fast,
              reliable, and always fresh.
            </p>

            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <GradientBtn href="/general" icon="fa-arrow-right">
                Explore News
              </GradientBtn>
              <a
                href="/About"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "14px 32px",
                  borderRadius: 50,
                  fontWeight: 600,
                  fontSize: "1rem",
                  textDecoration: "none",
                  color: "#6ee7b7",
                  background: "rgba(16, 185, 129, 0.08)",
                  border: "1px solid rgba(16, 185, 129, 0.22)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(16, 185, 129, 0.16)";
                  e.currentTarget.style.borderColor = "rgba(16, 185, 129, 0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(16, 185, 129, 0.08)";
                  e.currentTarget.style.borderColor = "rgba(16, 185, 129, 0.22)";
                }}
              >
                Learn More
              </a>
            </div>
          </div>
        </section>

        {/* STAT CARDS */}
        <section style={{ padding: "0 24px 80px", position: "relative", zIndex: 1 }}>
          <div
            style={{
              maxWidth: 1000,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 24,
            }}
          >
            <StatCard icon="fa-globe" value="1000+" label="News Sources" gradientFrom="#10b981" gradientTo="#34d399" />
            <StatCard icon="fa-clock" value="24/7" label="Real-Time Updates" gradientFrom="#14b8a6" gradientTo="#06b6d4" />
            <StatCard icon="fa-layer-group" value="7" label="Categories" gradientFrom="#f59e0b" gradientTo="#f97316" />
            <StatCard icon="fa-bolt" value="<1s" label="Load Time" gradientFrom="#34d399" gradientTo="#6ee7b7" />
          </div>
        </section>

        {/* CATEGORIES */}
        <section style={{ padding: "0 24px 100px", position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 1000, margin: "0 auto" }}>
            <h2
              style={{
                textAlign: "center",
                fontSize: "2rem",
                fontWeight: 700,
                color: "#e2e8f0",
                marginBottom: 8,
              }}
            >
              Browse by Category
            </h2>
            <p
              style={{
                textAlign: "center",
                color: "#94a3b8",
                marginBottom: 40,
                fontSize: "1rem",
              }}
            >
              Find the stories that matter most to you
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                gap: 16,
              }}
            >
              {categories.map((cat) => (
                <CategoryCard key={cat.name} {...cat} />
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section style={{ padding: "0 24px 100px", position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 1000, margin: "0 auto" }}>
            <h2
              style={{
                textAlign: "center",
                fontSize: "2rem",
                fontWeight: 700,
                color: "#e2e8f0",
                marginBottom: 8,
              }}
            >
              How It Works
            </h2>
            <p
              style={{
                textAlign: "center",
                color: "#94a3b8",
                marginBottom: 48,
                fontSize: "1rem",
              }}
            >
              Three simple steps to stay informed
            </p>

            <div style={{ display: "flex", gap: 40, justifyContent: "center", flexWrap: "wrap" }}>
              {[
                { step: "01", icon: "fa-magnifying-glass", title: "Browse", desc: "Pick a category that interests you from our curated list." },
                { step: "02", icon: "fa-newspaper", title: "Read", desc: "Dive into headlines, summaries, and full articles from trusted sources." },
                { step: "03", icon: "fa-bell", title: "Stay Updated", desc: "News refreshes automatically — you'll never miss a breaking story." },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    flex: "1 1 250px",
                    maxWidth: 300,
                    textAlign: "center",
                    padding: "32px 20px",
                    borderRadius: 20,
                    background: "rgba(13, 31, 23, 0.35)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(16, 185, 129, 0.07)",
                    transition: "all 0.3s ease",
                  }}
                  className="step-card"
                >
                  <div
                    style={{
                      fontSize: "3rem",
                      fontWeight: 900,
                      background: "linear-gradient(135deg, #10b981, #34d399)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      marginBottom: 8,
                    }}
                  >
                    {item.step}
                  </div>
                  <i
                    className={`fa-solid ${item.icon}`}
                    style={{ fontSize: "2rem", color: "#34d399", marginBottom: 16, display: "block" }}
                  />
                  <h3 style={{ color: "#e2e8f0", fontWeight: 700, marginBottom: 8 }}>{item.title}</h3>
                  <p style={{ color: "#94a3b8", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NEWSLETTER CTA */}
        <section style={{ padding: "0 24px 100px", position: "relative", zIndex: 1 }}>
          <div
            style={{
              maxWidth: 700,
              margin: "0 auto",
              textAlign: "center",
              padding: "48px 32px",
              borderRadius: 24,
              background: "linear-gradient(135deg, rgba(16,185,129,0.08), rgba(20,184,166,0.05))",
              border: "1px solid rgba(16, 185, 129, 0.15)",
            }}
          >
            <h3 style={{ color: "#e2e8f0", fontSize: "1.5rem", fontWeight: 700, marginBottom: 12 }}>
              Never Miss a Story
            </h3>
            <p style={{ color: "#94a3b8", marginBottom: 28, fontSize: "1rem" }}>
              Start exploring now and get the news that matters.
            </p>
            <GradientBtn href="/general" icon="fa-arrow-right">
              Start Reading
            </GradientBtn>
          </div>
        </section>

        <style>{`
          @keyframes float {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(20px, -30px) scale(1.05); }
          }
          .stat-card:hover {
            transform: translateY(-6px);
            border-color: rgba(16, 185, 129, 0.3) !important;
            box-shadow: 0 16px 48px rgba(16, 185, 129, 0.1) !important;
          }
          .step-card:hover {
            transform: translateY(-6px);
            border-color: rgba(16, 185, 129, 0.2) !important;
            box-shadow: 0 12px 36px rgba(16, 185, 129, 0.08) !important;
          }
        `}</style>
      </div>
    );
  }
}