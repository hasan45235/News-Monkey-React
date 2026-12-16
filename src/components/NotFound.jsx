import React from "react";
import { Link } from "react-router-dom";
import StateMessage from "./StateMessage";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page not found");
  return (
    <main id="main" className="container page">
      <StateMessage
        title="404: that page doesn't exist"
        action={
          <Link to="/" className="btn btn--primary">
            Back to the front page
          </Link>
        }
      >
        The link may be old or mistyped.
      </StateMessage>
    </main>
  );
}
