import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "./Icons";
import useDocumentTitle from "../hooks/useDocumentTitle";

const STEPS = [
  {
    title: "Pick a section",
    text: "Seven sections cover top stories, business, technology, science, health, sports and entertainment.",
  },
  {
    title: "Skim the headlines",
    text: "Each card shows the headline, a short summary, the publisher and how recent it is. Scroll and more stories load automatically.",
  },
  {
    title: "Read the original",
    text: "Tap any story to open it on the publisher's own site. We link out and never copy articles.",
  },
];

const STACK = ["React", "React Router", "NewsAPI", "Plain CSS"];

export default function About() {
  useDocumentTitle("About");

  return (
    <main id="main" className="container page page--narrow">
      <header className="page-head">
        <p className="eyebrow">About</p>
        <h1 className="page-title">A calmer way to read the news.</h1>
        <p className="page-sub page-sub--lg">
          News Monkey is a small independent project: a fast, readable front page for US headlines
          without ads, pop-ups or accounts.
        </p>
      </header>

      <section className="prose-block" aria-labelledby="how-heading">
        <h2 id="how-heading" className="block-title">
          How it works
        </h2>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step-num">{i + 1}</span>
              <div>
                <h3 className="step-title">{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="prose-block" aria-labelledby="good-heading">
        <h2 id="good-heading" className="block-title">
          Good to know
        </h2>
        <ul className="facts">
          <li>Headlines are supplied by NewsAPI and cover US sources.</li>
          <li>
            News Monkey doesn't write, edit or host any articles. Everything belongs to its
            original publisher.
          </li>
          <li>Your theme choice (light or dark) is saved in your browser. Nothing else is stored.</li>
        </ul>
      </section>

      <section className="prose-block" aria-labelledby="built-heading">
        <h2 id="built-heading" className="block-title">
          Built with
        </h2>
        <ul className="chips">
          {STACK.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
      </section>

      <div className="cta">
        <div>
          <h2 className="cta-title">Ready for today's headlines?</h2>
          <p>It takes about a minute to catch up.</p>
        </div>
        <Link to="/news/general" className="btn btn--primary">
          Start reading <ArrowRight width={16} height={16} />
        </Link>
      </div>
    </main>
  );
}
