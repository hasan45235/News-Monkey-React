import React, { Component } from "react";

// Feature Highlight Card
const FeatureCard = ({ icon, title, desc, accentColor }) => (
  <div
    className="feature-card"
    style={{
      background: "rgba(13, 31, 23, 0.45)",
      backdropFilter: "blur(14px)",
      border: "1px solid rgba(16, 185, 129, 0.08)",
      borderRadius: 20,
      padding: "32px 24px",
      textAlign: "center",
      transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
    }}
  >
    <div
      style={{
        width: 60,
        height: 60,
        borderRadius: 16,
        background: accentColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 20px",
        fontSize: "1.5rem",
        color: "#fff",
      }}
    >
      <i className={`fa-solid ${icon}`} />
    </div>
    <h3 style={{ color: "#e2e8f0", fontWeight: 700, fontSize: "1.15rem", marginBottom: 10 }}>
      {title}
    </h3>
    <p style={{ color: "#94a3b8", fontSize: "0.92rem", lineHeight: 1.65, margin: 0 }}>
      {desc}
    </p>
  </div>
);

export default class About extends Component {
  constructor() {
    super();
    document.title = "About — News Monkey";
  }

  componentDidMount = () => {
    const steps = [10, 30, 50, 80, 100];
    const delays = [200, 400, 500, 700, 800];
    steps.forEach((p, i) => {
      setTimeout(() => this.props.setProgress(p), delays[i]);
    });
  };

  render() {
    const features = [
      {
        icon: "fa-bolt-lightning",
        title: "Real-Time Updates",
        desc: "Our news feed refreshes continuously, pulling the latest headlines so you're always in the loop — never stale, never outdated.",
        accentColor: "linear-gradient(135deg, #f59e0b, #f97316)",
      },
      {
        icon: "fa-layer-group",
        title: "7 Diverse Categories",
        desc: "From Business to Entertainment, Science to Sports — explore seven curated categories and find the stories that interest you most.",
        accentColor: "linear-gradient(135deg, #10b981, #34d399)",
      },
      {
        icon: "fa-gauge-high",
        title: "Blazing Fast",
        desc: "Built with React for a lightning-quick, single-page experience. Pages load instantly with smooth transitions and zero lag.",
        accentColor: "linear-gradient(135deg, #06b6d4, #14b8a6)",
      },
      {
        icon: "fa-mobile-screen",
        title: "Fully Responsive",
        desc: "Whether you're on desktop, tablet, or mobile — News Monkey adapts beautifully to any screen size for reading on the go.",
        accentColor: "linear-gradient(135deg, #8b5cf6, #a855f7)",
      },
      {
        icon: "fa-shield-halved",
        title: "Trusted Sources",
        desc: "We aggregate from reputable news outlets across the United States, ensuring you get accurate and credible information every time.",
        accentColor: "linear-gradient(135deg, #14b8a6, #06b6d4)",
      },
      {
        icon: "fa-eye",
        title: "Clean Reading Experience",
        desc: "No clutter, no distractions — just the news. Our minimalist design puts the content front and center for focused reading.",
        accentColor: "linear-gradient(135deg, #ec4899, #f43f5e)",
      },
    ];

    const techStack = [
      { name: "React", icon: "fa-react", color: "#61dafb" },
      { name: "Bootstrap", icon: "fa-bootstrap", color: "#7952b3" },
      { name: "News API", icon: "fa-cloud", color: "#34d399" },
      { name: "JavaScript", icon: "fa-js", color: "#f7df1e" },
    ];

    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(180deg, #0a1628 0%, #0d1f17 100%)", overflow: "hidden" }}>
        {/* HERO */}
        <section
          style={{
            padding: "120px 24px 80px",
            position: "relative",
            overflow: "hidden",
            textAlign: "center",
          }}
        >
          {/* Ambient blobs */}
          <div
            style={{
              position: "absolute",
              top: "-15%",
              right: "-10%",
              width: 450,
              height: 450,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(16,185,129,0.15), transparent 70%)",
              filter: "blur(70px)",
              animation: "blobFloat 10s ease-in-out infinite",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-15%",
              left: "-10%",
              width: 400,
              height: 400,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(20,184,166,0.12), transparent 70%)",
              filter: "blur(70px)",
              animation: "blobFloat 12s ease-in-out infinite reverse",
            }}
          />

          <div style={{ maxWidth: 800, margin: "0 auto", position: "relative", zIndex: 1 }}>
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
              🐵 About the Platform
            </span>

            <h1
              style={{
                fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
                fontWeight: 800,
                lineHeight: 1.2,
                margin: "0 0 20px",
                background: "linear-gradient(135deg, #e2e8f0, #6ee7b7, #34d399)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Your Go-To Source
              <br />
              for the Latest News
            </h1>

            <p
              style={{
                color: "#94a3b8",
                fontSize: "1.1rem",
                lineHeight: 1.75,
                maxWidth: 600,
                margin: "0 auto",
              }}
            >
              News Monkey is a modern, React-powered news aggregator designed to deliver
              timely and reliable headlines from across the United States. We believe
              staying informed should be simple, fast, and enjoyable.
            </p>
          </div>
        </section>

        {/* OUR STORY */}
        <section style={{ padding: "0 24px 80px", position: "relative", zIndex: 1 }}>
          <div
            style={{
              maxWidth: 800,
              margin: "0 auto",
              background: "rgba(13, 31, 23, 0.35)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(16, 185, 129, 0.1)",
              borderRadius: 24,
              padding: "48px 40px",
            }}
          >
            <h2
              style={{
                fontSize: "1.8rem",
                fontWeight: 700,
                color: "#e2e8f0",
                marginBottom: 20,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span style={{ fontSize: "2rem" }}>📖</span> Our Story
            </h2>
            <p style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: "1.02rem", marginBottom: 16 }}>
              News Monkey was born out of a simple idea — make news accessible to everyone
              without the noise. In a world overflowing with information, finding the stories
              that matter can feel overwhelming. We built News Monkey to cut through the
              clutter and bring you a streamlined, visually appealing way to stay updated.
            </p>
            <p style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: "1.02rem", marginBottom: 16 }}>
              Powered by a robust news API, we aggregate headlines in real time across seven
              major categories — <strong style={{ color: "#6ee7b7" }}>Business</strong>,{" "}
              <strong style={{ color: "#6ee7b7" }}>Technology</strong>,{" "}
              <strong style={{ color: "#6ee7b7" }}>Health</strong>,{" "}
              <strong style={{ color: "#6ee7b7" }}>Sports</strong>,{" "}
              <strong style={{ color: "#6ee7b7" }}>Science</strong>,{" "}
              <strong style={{ color: "#6ee7b7" }}>Entertainment</strong>, and{" "}
              <strong style={{ color: "#6ee7b7" }}>General</strong>. Every article you see
              is sourced from trusted outlets and delivered with speed.
            </p>
            <p style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: "1.02rem", margin: 0 }}>
              Whether you're catching up during your morning coffee or researching the
              latest tech trends, News Monkey is here to keep you informed — one headline
              at a time. 🐵
            </p>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section style={{ padding: "0 24px 80px", position: "relative", zIndex: 1 }}>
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
              Why News Monkey?
            </h2>
            <p
              style={{
                textAlign: "center",
                color: "#94a3b8",
                marginBottom: 40,
                fontSize: "1rem",
              }}
            >
              What makes us the smart choice for daily news
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 20,
              }}
            >
              {features.map((f, i) => (
                <FeatureCard key={i} {...f} />
              ))}
            </div>
          </div>
        </section>

        {/* TECH STACK */}
        <section style={{ padding: "0 24px 100px", position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
            <h2
              style={{
                fontSize: "1.6rem",
                fontWeight: 700,
                color: "#e2e8f0",
                marginBottom: 8,
              }}
            >
              Built With Modern Tech
            </h2>
            <p style={{ color: "#94a3b8", marginBottom: 36, fontSize: "0.95rem" }}>
              The technologies powering News Monkey
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 32,
                flexWrap: "wrap",
              }}
            >
              {techStack.map((tech) => (
                <div
                  key={tech.name}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 10,
                    padding: "20px 28px",
                    borderRadius: 16,
                    background: "rgba(13, 31, 23, 0.4)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(16, 185, 129, 0.08)",
                    transition: "all 0.3s ease",
                  }}
                  className="tech-badge"
                >
                  <i
                    className={`fa-brands ${tech.icon}`}
                    style={{ fontSize: "2rem", color: tech.color }}
                  />
                  <span style={{ color: "#cbd5e1", fontSize: "0.85rem", fontWeight: 600 }}>
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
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
              Ready to Explore?
            </h3>
            <p style={{ color: "#94a3b8", marginBottom: 28, fontSize: "1rem" }}>
              Dive into the latest headlines and never miss a story again.
            </p>
            <a
              href="/general"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "14px 36px",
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
              Browse News <i className="fa-solid fa-arrow-right" style={{ fontSize: "0.85rem" }} />
            </a>
          </div>
        </section>

        {/* Animations */}
        <style>{`
          @keyframes blobFloat {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(25px, -35px) scale(1.08); }
          }
          .feature-card:hover {
            transform: translateY(-8px);
            border-color: rgba(16,185,129,0.25) !important;
            box-shadow: 0 20px 50px rgba(16,185,129,0.08) !important;
          }
          .tech-badge:hover {
            transform: translateY(-4px);
            border-color: rgba(16,185,129,0.25) !important;
            box-shadow: 0 12px 32px rgba(16,185,129,0.08) !important;
          }
        `}</style>
      </div>
    );
  }
}