import React, { useState, useEffect } from "react";
import NewsItem from "./NewsItem";
import Loading from "./Loading.jsx";
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const pageSize = 20;
  const [totalResult, setTotalResult] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(true);

  const capital = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  const categoryTitles = {
    general: "Top Headlines",
    business: "Business",
    health: "Health",
    sports: "Sports",
    technology: "Technology",
    science: "Science",
    entertainment: "Entertainment",
  };

  const categoryIcons = {
    general: "fa-globe",
    business: "fa-briefcase",
    health: "fa-heart-pulse",
    sports: "fa-futbol",
    technology: "fa-microchip",
    science: "fa-flask",
    entertainment: "fa-film",
  };

  const categoryColors = {
    general: "#10b981",
    business: "#f59e0b",
    health: "#f43f5e",
    sports: "#8b5cf6",
    technology: "#06b6d4",
    science: "#f97316",
    entertainment: "#ec4899",
  };

  document.title = `${capital(props.category)} Headlines — News Monkey`;

  const update = async () => {
    props.setProgress(10);
    setLoading(true);
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${pageSize}`;
    props.setProgress(30);
    let data = await fetch(url);
    props.setProgress(60);
    let updatedData = await data.json();
    setArticles(updatedData.articles);
    setTotalResult(updatedData.totalResults);
    setLoading(false);
    props.setProgress(100);
    setPage(page + 1);
  };

  useEffect(() => {
    update();
    // eslint-disable-next-line
  }, []);

  const fetchMoreData = async () => {
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${pageSize}`;
    setLoading(true);
    let data = await fetch(url);
    let updatedData = await data.json();

    setArticles(articles.concat(updatedData.articles));
    setTotalResult(updatedData.totalResults);
    setLoading(false);
    setPage(page + 1);
    setLoader(updatedData?.articles?.length === 0 ? false : true);
  };

  const catColor = categoryColors[props.category] || "#10b981";
  const catIcon = categoryIcons[props.category] || "fa-globe";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #0a1628 0%, #0d1f17 100%)",
        paddingTop: 90,
        paddingBottom: 60,
      }}
    >
      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "0 24px" }}>
        {/* Page Header */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          {/* Category Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 20px",
              borderRadius: 50,
              background: `${catColor}18`,
              border: `1px solid ${catColor}30`,
              marginBottom: 10,
            }}
          >
            <i
              className={`fa-solid ${catIcon}`}
              style={{ color: catColor, fontSize: "0.95rem" }}
            />
            <span
              style={{
                color: catColor,
                fontWeight: 600,
                fontSize: "0.8rem",
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}
            >
              {categoryTitles[props.category] || capital(props.category)}
            </span>
          </div>

          {/* Main Heading */}
          <h1
            style={{
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              margin: "8px 0 8px",
              background: "linear-gradient(135deg, #e2e8f0 0%, #6ee7b7 50%, #34d399 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Top {capital(props.category)} Headlines
          </h1>

          {/* Article Count */}
          {!loading && totalResult > 0 && (
            <p style={{ color: "#94a3b8", fontSize: "0.9rem", margin: 0 }}>
              <i className="fa-solid fa-newspaper" style={{ marginRight: 6, color: "#6ee7b7" }} />
              {totalResult.toLocaleString()} articles available
            </p>
          )}
        </div>

        {/* Initial Loading */}
        {loading && (
          <div style={{ display: "flex", justifyContent: "center", padding: "60px 0" }}>
            <Loading />
          </div>
        )}

        {/* Infinite Scroll Wrapper */}
        {!loading && (
          <InfiniteScroll
            dataLength={articles.length}
            next={fetchMoreData}
            hasMore={articles.length !== totalResult}
            loader={
              loader ? (
                <div style={{ display: "flex", justifyContent: "center", padding: "40px 0" }}>
                  <Loading />
                </div>
              ) : (
                ""
              )
            }
            endMessage={
              articles.length > 0 && (
                <p
                  style={{
                    textAlign: "center",
                    color: "#6ee7b7",
                    padding: "40px 0",
                    fontWeight: 600,
                    fontSize: "1rem",
                  }}
                >
                  <i className="fa-solid fa-check-circle" style={{ marginRight: 8 }} />
                  You're all caught up! 🐵
                </p>
              )
            }
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 24,
                justifyContent: "center",
                overflow: "visible",
              }}
            >
              {articles.map((element, index) => {
                return (
                  <NewsItem
                    key={index}
                    title={element.title ? element.title.slice(0, 45) : "Untitled"}
                    desc={element.description}
                    imageUrl={element.urlToImage}
                    keyUrl={element.url}
                    author={element.author}
                    date={element.publishedAt}
                    source={element.source.name}
                  />
                );
              })}
            </div>
          </InfiniteScroll>
        )}

        {/* Empty State */}
        {!loading && articles.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: "4rem", marginBottom: 16 }}>📭</div>
            <h3 style={{ color: "#e2e8f0", fontWeight: 700, marginBottom: 8 }}>
              No articles found
            </h3>
            <p style={{ color: "#94a3b8", fontSize: "0.95rem" }}>
              Try a different category or check back later for fresh headlines.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default News;