import React from "react";
import img from "./default-image.jpg";

const NewsItem = (props) => {
  const defaultDesc =
    "A description paragraph provides a detailed account of a person, place, thing, or idea, focusing on its characteristics and qualities.";

  const { title, desc, imageUrl, keyUrl, author, date, source } = props;

  const dateTime = (date) => {
    if (!date) return "Unknown date";
    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
    const updatedDate = new Date(date);
    const day = updatedDate.getDate();
    const month = months[updatedDate.getMonth()];
    const year = updatedDate.getFullYear();
    return `${day} ${month}, ${year}`;
  };

  // Source badge colors
  const sourceColors = {
    CNN: "#ef4444",
    "BBC News": "#f59e0b",
    Reuters: "#f97316",
    "The Verge": "#8b5cf6",
    ESPN: "#10b981",
    "Fox News": "#ef4444",
    "The Washington Post": "#3b82f6",
    "The New York Times": "#ec4899",
    "NBC News": "#06b6d4",
    "ABC News": "#6366f1",
    "CBS News": "#14b8a6",
    Bloomberg: "#f59e0b",
    "USA Today": "#3b82f6",
    Politico: "#ef4444",
    "Associated Press": "#10b981",
    Wired: "#8b5cf6",
    TechCrunch: "#10b981",
    "Ars Technica": "#f97316",
    default: "#10b981",
  };

  const badgeColor = sourceColors[source] || sourceColors["default"];

  return (
    <div
      className="nm-card"
      style={{
        width: 310,
        minHeight: 420,
        borderRadius: 20,
        background: "rgba(13, 31, 23, 0.55)",
        backdropFilter: "blur(16px)",
        border: "1px solid rgba(16, 185, 129, 0.08)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative",
      }}
    >
      {/* Image Container */}
      <div style={{ position: "relative", height: 170, overflow: "hidden" }}>
        <img
          src={!imageUrl ? img : imageUrl}
          alt="news"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.5s ease",
          }}
          className="nm-card-img"
        />

        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 60,
            background: "linear-gradient(to top, rgba(13,31,23,0.9), transparent)",
          }}
        />

        {/* Source Badge */}
        <span
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            padding: "5px 14px",
            borderRadius: 50,
            background: badgeColor,
            color: "#fff",
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: 0.5,
            textTransform: "uppercase",
            boxShadow: "0 2px 12px rgba(0,0,0,0.3)",
            maxWidth: "calc(100% - 24px)",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {source}
        </span>
      </div>

      {/* Card Body */}
      <div
        style={{
          padding: "16px 18px 20px",
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Title */}
        <h5
          style={{
            color: "#e2e8f0",
            fontWeight: 700,
            fontSize: "1rem",
            lineHeight: 1.4,
            marginBottom: 8,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {title}...
        </h5>

        {/* Description */}
        <p
          style={{
            color: "#94a3b8",
            fontSize: "0.83rem",
            lineHeight: 1.6,
            marginBottom: 12,
            flex: 1,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {(!desc ? defaultDesc : desc).slice(0, 100)}...
        </p>

        {/* Meta — Author & Date */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 14,
          }}
        >
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #10b981, #34d399)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.6rem",
              color: "#fff",
            }}
          >
            <i className="fa-solid fa-user" />
          </div>
          <div>
            <p
              style={{
                color: "#cbd5e1",
                fontSize: "0.72rem",
                margin: 0,
                fontWeight: 600,
                lineHeight: 1.3,
              }}
            >
              {(!author ? "Unknown" : author).slice(0, 22)}
            </p>
            <p
              style={{
                color: "#64748b",
                fontSize: "0.68rem",
                margin: 0,
                lineHeight: 1.3,
              }}
            >
              {dateTime(date)}
            </p>
          </div>
        </div>

        {/* Visit Button */}
        <a
          href={keyUrl}
          rel="noreferrer"
          target="_blank"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            padding: "10px 20px",
            borderRadius: 50,
            fontWeight: 600,
            fontSize: "0.82rem",
            textDecoration: "none",
            color: "#fff",
            background: "linear-gradient(135deg, #10b981, #34d399, #14b8a6)",
            backgroundSize: "200% 200%",
            backgroundPosition: "0% 0%",
            boxShadow: "0 3px 16px rgba(16, 185, 129, 0.2)",
            transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
            alignSelf: "flex-start",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundPosition = "100% 100%";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 24px rgba(52, 211, 153, 0.35)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundPosition = "0% 0%";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 3px 16px rgba(16, 185, 129, 0.2)";
          }}
        >
          Read Article
          <i className="fa-solid fa-arrow-up-right-from-square" style={{ fontSize: "0.65rem" }} />
        </a>
      </div>

      {/* Inject hover styles */}
      <style>{`
        .nm-card:hover {
          transform: translateY(-6px);
          border-color: rgba(16, 185, 129, 0.3) !important;
          box-shadow: 0 20px 50px rgba(16, 185, 129, 0.08), 0 0 40px rgba(16, 185, 129, 0.03) !important;
        }
        .nm-card:hover .nm-card-img {
          transform: scale(1.06);
        }
      `}</style>
    </div>
  );
};

export default NewsItem;